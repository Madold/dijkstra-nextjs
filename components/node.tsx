'use client';

import React from 'react';
import { useGraphStore } from '@/lib/store';
import { Node as NodeType } from '@/lib/dijkstra';
import { cn } from '@/lib/utils';

interface NodeProps {
  node: NodeType;
  onDragStart: (nodeId: string, e: React.MouseEvent) => void;
}

export function Node({ node, onDragStart }: NodeProps) {
  const {
    startNodeId,
    endNodeId,
    mode,
    selectedNode,
    currentStep,
    shortestPath,
    algorithm,
    setStartNode,
    setEndNode,
    setSelectedNode,
  } = useGraphStore();

  const isStart = startNodeId === node.id;
  const isEnd = endNodeId === node.id;
  const isSelected = selectedNode === node.id;
  const isCurrentStep = currentStep?.current === node.id;
  const isVisited = algorithm.visited.has(node.id);
  const isInShortestPath = shortestPath.includes(node.id);
  const distance = algorithm.distances[node.id];

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (mode === 'select-start') {
      setStartNode(node.id);
    } else if (mode === 'select-end') {
      setEndNode(node.id);
    } else if (mode === 'add-edge') {
      setSelectedNode(node.id);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (mode === 'draw') {
      onDragStart(node.id, e);
    }
  };

  const getNodeColor = () => {
    if (isInShortestPath) return 'bg-purple-500 text-white border-purple-600';
    if (isCurrentStep) return 'bg-yellow-400 text-black border-yellow-500';
    if (isStart) return 'bg-green-500 text-white border-green-600';
    if (isEnd) return 'bg-red-500 text-white border-red-600';
    if (isVisited) return 'bg-orange-200 text-orange-800 border-orange-300';
    if (isSelected) return 'bg-blue-600 text-white border-blue-700';
    return 'bg-blue-500 text-white border-blue-600';
  };

  return (
    <div
      className={cn(
        'absolute transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 flex items-center justify-center font-semibold text-sm cursor-pointer transition-all duration-200 hover:scale-110 shadow-md select-none z-10',
        getNodeColor()
      )}
      style={{
        left: node.x,
        top: node.y,
      }}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
    >
      <div className="flex flex-col items-center">
        <span className="text-xs font-bold">{node.label}</span>
        {distance !== undefined && distance !== Infinity && (
          <span className="text-xs opacity-75">
            {distance}
          </span>
        )}
      </div>
    </div>
  );
}