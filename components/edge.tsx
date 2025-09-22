'use client';

import React from 'react';
import { useGraphStore } from '@/lib/store';
import { Edge as EdgeType } from '@/lib/dijkstra';
import { cn } from '@/lib/utils';

interface EdgeProps {
  edge: EdgeType;
}

export function Edge({ edge }: EdgeProps) {
  const { nodes, shortestPath } = useGraphStore();

  const fromNode = nodes.find(n => n.id === edge.from);
  const toNode = nodes.find(n => n.id === edge.to);

  if (!fromNode || !toNode) return null;

  const isInShortestPath = 
    shortestPath.includes(edge.from) && 
    shortestPath.includes(edge.to) &&
    Math.abs(shortestPath.indexOf(edge.from) - shortestPath.indexOf(edge.to)) === 1;

  // Calculate edge position
  const dx = toNode.x - fromNode.x;
  const dy = toNode.y - fromNode.y;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;

  // Calculate label position (midpoint)
  const labelX = (fromNode.x + toNode.x) / 2;
  const labelY = (fromNode.y + toNode.y) / 2;

  return (
    <g>
      {/* Edge line */}
      <line
        x1={fromNode.x}
        y1={fromNode.y}
        x2={toNode.x}
        y2={toNode.y}
        stroke={isInShortestPath ? '#a855f7' : '#6b7280'}
        strokeWidth={isInShortestPath ? '3' : '2'}
        className="transition-all duration-200"
      />
      
      {/* Weight label background */}
      <circle
        cx={labelX}
        cy={labelY}
        r="12"
        fill="white"
        stroke={isInShortestPath ? '#a855f7' : '#6b7280'}
        strokeWidth="1"
        className="transition-all duration-200"
      />
      
      {/* Weight label text */}
      <text
        x={labelX}
        y={labelY}
        textAnchor="middle"
        dominantBaseline="central"
        className={cn(
          'text-xs font-semibold fill-current transition-all duration-200',
          isInShortestPath ? 'text-purple-600' : 'text-gray-600'
        )}
      >
        {edge.weight}
      </text>
    </g>
  );
}