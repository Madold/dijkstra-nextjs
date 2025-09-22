'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useGraphStore } from '@/lib/store';
import { dijkstra } from '@/lib/dijkstra';
import { Play, Square, RotateCcw, Trash2, Plus } from 'lucide-react';

const edgeSchema = z.object({
  weight: z.number().min(1).max(999),
});

type EdgeFormData = z.infer<typeof edgeSchema>;

export function ControlsPanel() {
  const {
    nodes,
    edges,
    startNodeId,
    endNodeId,
    mode,
    selectedNode,
    isRunning,
    currentStep,
    algorithm,
    setMode,
    setSelectedNode,
    addEdge,
    setAlgorithmState,
    setCurrentStep,
    setShortestPath,
    setIsRunning,
    reset,
    clearGraph,
  } = useGraphStore();

  const [showEdgeDialog, setShowEdgeDialog] = useState(false);
  const [edgeNodes, setEdgeNodes] = useState<{ from: string; to: string } | null>(null);
  const [firstSelectedNode, setFirstSelectedNode] = useState<string | null>(null);

  const { register, handleSubmit, reset: resetForm, formState: { errors } } = useForm<EdgeFormData>({
    resolver: zodResolver(edgeSchema),
    defaultValues: { weight: 1 },
  });

  const startNodeLabel = nodes.find(n => n.id === startNodeId)?.label;
  const endNodeLabel = nodes.find(n => n.id === endNodeId)?.label;

  // Watch for node selection changes in add-edge mode
  React.useEffect(() => {
    if (mode === 'add-edge' && selectedNode) {
      if (!firstSelectedNode) {
        // First node selected
        setFirstSelectedNode(selectedNode);
      } else if (firstSelectedNode !== selectedNode) {
        // Second node selected - show dialog
        setEdgeNodes({ from: firstSelectedNode, to: selectedNode });
        setShowEdgeDialog(true);
      }
    }
  }, [selectedNode, mode, firstSelectedNode]);

  // Reset first selected node when mode changes
  React.useEffect(() => {
    if (mode !== 'add-edge') {
      setFirstSelectedNode(null);
    }
  }, [mode]);

  const handleModeChange = (newMode: typeof mode) => {
    setMode(newMode);
    setSelectedNode(null);
    setFirstSelectedNode(null);
  };

  const onEdgeSubmit = (data: EdgeFormData) => {
    if (edgeNodes) {
      addEdge(edgeNodes.from, edgeNodes.to, data.weight);
      setEdgeNodes(null);
      setShowEdgeDialog(false);
      resetForm();
      setSelectedNode(null);
      setFirstSelectedNode(null);
      setMode('draw');
    }
  };

  const runDijkstra = async () => {
    if (!startNodeId || !endNodeId || isRunning) return;

    setIsRunning(true);
    reset();

    const steps: any[] = [];
    const result = dijkstra(nodes, edges, startNodeId, endNodeId, (step) => {
      steps.push(step);
    });

    // Animate through steps
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      setCurrentStep(step);
      setAlgorithmState({
        distances: step.distances,
        visited: step.visited,
      });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Show final result
    setShortestPath(result.path);
    setCurrentStep(null);
    setIsRunning(false);
  };

  const handleReset = () => {
    reset();
    setMode('draw');
    setSelectedNode(null);
  };

  const canRun = startNodeId && endNodeId && !isRunning && nodes.length > 1;

  return (
    <>
      <Card className="w-80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Algoritmo de Dijkstra
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Mode Selection */}
          <div className="space-y-2">
            <Label>Modo</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={mode === 'draw' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleModeChange('draw')}
              >
                Dibujar Nodos
              </Button>
              <Button
                variant={mode === 'add-edge' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleModeChange('add-edge')}
              >
                Añadir Arista
              </Button>
              <Button
                variant={mode === 'select-start' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleModeChange('select-start')}
              >
                Seleccionar Inicio
              </Button>
              <Button
                variant={mode === 'select-end' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleModeChange('select-end')}
              >
                Seleccionar Final
              </Button>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <div className="text-sm">
              <div className="flex justify-between">
                <span>Nodos:</span>
                <span>{nodes.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Aristas:</span>
                <span>{edges.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Nodo de Inicio:</span>
                <span className="font-mono">{startNodeLabel || 'Ninguno'}</span>
              </div>
              <div className="flex justify-between">
                <span>Nodo Final:</span>
                <span className="font-mono">{endNodeLabel || 'Ninguno'}</span>
              </div>
            </div>
          </div>

          {/* Algorithm Controls */}
          <div className="space-y-2">
            <Button
              onClick={runDijkstra}
              disabled={!canRun}
              className="w-full"
              size="lg"
            >
              <Play className="w-4 h-4 mr-2" />
              Ejecutar Dijkstra
            </Button>
            
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={handleReset}
                variant="outline"
                size="sm"
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Reiniciar
              </Button>
              <Button
                onClick={clearGraph}
                variant="outline"
                size="sm"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Limpiar Todo
              </Button>
            </div>
          </div>

          {/* Current Step Info */}
          {currentStep && (
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm font-medium text-blue-900">
                Paso {currentStep.step}
              </div>
              <div className="text-xs text-blue-700 mt-1">
                {currentStep.description}
              </div>
            </div>
          )}

          {/* Instructions */}
          {mode === 'draw' && (
            <div className="text-xs text-gray-600 p-2 bg-gray-50 rounded">
              Haz clic en el lienzo para añadir nodos. Arrastra los nodos para moverlos.
            </div>
          )}
          {mode === 'add-edge' && (
            <div className="text-xs text-gray-600 p-2 bg-gray-50 rounded">
              {!firstSelectedNode 
                ? "Haz clic en el primer nodo para comenzar a crear una arista."
                : `Seleccionado: ${nodes.find(n => n.id === firstSelectedNode)?.label}. Ahora haz clic en el segundo nodo.`
              }
            </div>
          )}
          {mode === 'select-start' && (
            <div className="text-xs text-gray-600 p-2 bg-gray-50 rounded">
              Haz clic en un nodo para establecerlo como punto de inicio.
            </div>
          )}
          {mode === 'select-end' && (
            <div className="text-xs text-gray-600 p-2 bg-gray-50 rounded">
              Haz clic en un nodo para establecerlo como punto final.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edge Weight Dialog */}
      <Dialog open={showEdgeDialog} onOpenChange={setShowEdgeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Añadir Arista</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onEdgeSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="weight">Peso de la Arista</Label>
              <Input
                id="weight"
                type="number"
                {...register('weight', { valueAsNumber: true })}
                placeholder="Ingrese el peso (1-999)"
              />
              {errors.weight && (
                <p className="text-sm text-red-500 mt-1">
                  El peso debe estar entre 1 y 999
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <Button type="submit">Añadir Arista</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowEdgeDialog(false);
                  setEdgeNodes(null);
                  resetForm();
                  setSelectedNode(null);
                  setFirstSelectedNode(null);
                  setMode('draw');
                }}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}