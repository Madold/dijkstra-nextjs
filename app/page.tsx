'use client';

import React from 'react';
import { GraphCanvas } from '@/components/graph-canvas';
import { ControlsPanel } from '@/components/controls-panel';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Visualizador del Algoritmo de Dijkstra
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Crea nodos, conéctalos con aristas ponderadas, y observa como el algoritmo de Dijkstra 
            encuentra el camino más corto entre los puntos de inicio y fin que selecciones.
          </p>
        </div>
        
        <div className="flex gap-8 justify-center items-start">
          <GraphCanvas width={800} height={600} />
          <ControlsPanel />
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              <span>Nodo Normal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span>Nodo de Inicio</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span>Nodo Final</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
              <span>Nodo Actual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-200 rounded-full border border-orange-300"></div>
              <span>Visitado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
              <span>Camino Más Corto</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}