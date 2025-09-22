import { create } from 'zustand';
import { Node, Edge, DijkstraStep } from './dijkstra';

export interface GraphState {
  nodes: Node[];
  edges: Edge[];
  startNodeId: string | null;
  endNodeId: string | null;
  isRunning: boolean;
  currentStep: DijkstraStep | null;
  shortestPath: string[];
  mode: 'draw' | 'select-start' | 'select-end' | 'add-edge';
  selectedNode: string | null;
  algorithm: {
    distances: Record<string, number>;
    visited: Set<string>;
  };
  
  // Actions
  addNode: (x: number, y: number) => void;
  removeNode: (id: string) => void;
  updateNode: (id: string, updates: Partial<Node>) => void;
  addEdge: (from: string, to: string, weight: number) => void;
  removeEdge: (id: string) => void;
  setStartNode: (id: string | null) => void;
  setEndNode: (id: string | null) => void;
  setMode: (mode: GraphState['mode']) => void;
  setSelectedNode: (id: string | null) => void;
  setAlgorithmState: (state: Partial<GraphState['algorithm']>) => void;
  setCurrentStep: (step: DijkstraStep | null) => void;
  setShortestPath: (path: string[]) => void;
  setIsRunning: (running: boolean) => void;
  handleNodeSelect: (nodeId: string) => void;
  reset: () => void;
  clearGraph: () => void;
}

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: [],
  edges: [],
  startNodeId: null,
  endNodeId: null,
  isRunning: false,
  currentStep: null,
  shortestPath: [],
  mode: 'draw',
  selectedNode: null,
  algorithm: {
    distances: {},
    visited: new Set(),
  },

  addNode: (x, y) => {
    const nodes = get().nodes;
    const id = `node-${Date.now()}`;
    const label = String.fromCharCode(65 + nodes.length); // A, B, C, etc.
    
    set({
      nodes: [...nodes, { id, x, y, label }]
    });
  },

  removeNode: (id) => {
    const { nodes, edges } = get();
    set({
      nodes: nodes.filter(n => n.id !== id),
      edges: edges.filter(e => e.from !== id && e.to !== id),
      startNodeId: get().startNodeId === id ? null : get().startNodeId,
      endNodeId: get().endNodeId === id ? null : get().endNodeId,
    });
  },

  updateNode: (id, updates) => {
    const nodes = get().nodes;
    set({
      nodes: nodes.map(n => n.id === id ? { ...n, ...updates } : n)
    });
  },

  addEdge: (from, to, weight) => {
    if (from === to) return;
    
    const edges = get().edges;
    const existingEdge = edges.find(e => 
      (e.from === from && e.to === to) || (e.from === to && e.to === from)
    );
    
    if (existingEdge) {
      set({
        edges: edges.map(e => 
          e.id === existingEdge.id ? { ...e, weight } : e
        )
      });
    } else {
      const id = `edge-${Date.now()}`;
      set({
        edges: [...edges, { id, from, to, weight }]
      });
    }
  },

  removeEdge: (id) => {
    set({
      edges: get().edges.filter(e => e.id !== id)
    });
  },

  setStartNode: (id) => set({ startNodeId: id }),
  setEndNode: (id) => set({ endNodeId: id }),
  setMode: (mode) => set({ mode }),
  setSelectedNode: (id) => set({ selectedNode: id }),
  
  setAlgorithmState: (state) => {
    set({
      algorithm: { ...get().algorithm, ...state }
    });
  },

  setCurrentStep: (step) => set({ currentStep: step }),
  setShortestPath: (path) => set({ shortestPath: path }),
  setIsRunning: (running) => set({ isRunning: running }),

  handleNodeSelect: (nodeId) => {
    const state = get();
    if (state.mode === 'add-edge') {
      if (!state.selectedNode) {
        // First node selection
        set({ selectedNode: nodeId });
      } else if (state.selectedNode !== nodeId) {
        // Second node selection - trigger edge creation dialog
        // This will be handled by the controls panel
        set({ selectedNode: nodeId });
      }
    }
  },

  reset: () => {
    set({
      isRunning: false,
      currentStep: null,
      shortestPath: [],
      algorithm: {
        distances: {},
        visited: new Set(),
      },
    });
  },

  clearGraph: () => {
    set({
      nodes: [],
      edges: [],
      startNodeId: null,
      endNodeId: null,
      isRunning: false,
      currentStep: null,
      shortestPath: [],
      mode: 'draw',
      selectedNode: null,
      algorithm: {
        distances: {},
        visited: new Set(),
      },
    });
  },
}));