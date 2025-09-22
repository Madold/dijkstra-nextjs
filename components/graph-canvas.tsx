'use client';

import React, { useRef, useCallback, useState } from 'react';
import { useGraphStore } from '@/lib/store';
import { Node as NodeComponent } from './node';
import { Edge as EdgeComponent } from './edge';

interface GraphCanvasProps {
  width: number;
  height: number;
}

export function GraphCanvas({ width, height }: GraphCanvasProps) {
  const {
    nodes,
    edges,
    mode,
    selectedNode,
    addNode,
    setSelectedNode,
    updateNode,
  } = useGraphStore();
  
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    if (mode !== 'draw' || isDragging) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    addNode(x, y);
  }, [mode, addNode, isDragging]);

  const handleNodeDragStart = useCallback((nodeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedNode(nodeId);
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  }, [setSelectedNode]);

  const handleNodeDrag = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !selectedNode || !dragStart) return;

    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    const node = nodes.find(n => n.id === selectedNode);
    if (node) {
      updateNode(selectedNode, {
        x: Math.max(30, Math.min(width - 30, node.x + deltaX)),
        y: Math.max(30, Math.min(height - 30, node.y + deltaY)),
      });
    }

    setDragStart({ x: e.clientX, y: e.clientY });
  }, [isDragging, selectedNode, dragStart, nodes, updateNode, width, height]);

  const handleNodeDragEnd = useCallback(() => {
    setIsDragging(false);
    setDragStart(null);
    setSelectedNode(null);
  }, [setSelectedNode]);

  return (
    <div
      ref={canvasRef}
      className="relative bg-gray-50 border border-gray-200 rounded-lg overflow-hidden cursor-crosshair"
      style={{ width, height }}
      onClick={handleCanvasClick}
      onMouseMove={handleNodeDrag}
      onMouseUp={handleNodeDragEnd}
      onMouseLeave={handleNodeDragEnd}
    >
      {/* Grid background */}
      <svg
        className="absolute inset-0 pointer-events-none"
        width={width}
        height={height}
      >
        <defs>
          <pattern
            id="grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Edges */}
      <svg
        className="absolute inset-0 pointer-events-none"
        width={width}
        height={height}
      >
        {edges.map(edge => (
          <EdgeComponent key={edge.id} edge={edge} />
        ))}
      </svg>

      {/* Nodes */}
      {nodes.map(node => (
        <NodeComponent
          key={node.id}
          node={node}
          onDragStart={handleNodeDragStart}
        />
      ))}
    </div>
  );
}