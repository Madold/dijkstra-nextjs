export interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
}

export interface Edge {
  id: string;
  from: string;
  to: string;
  weight: number;
}

export interface DijkstraResult {
  distances: Record<string, number>;
  previous: Record<string, string | null>;
  visited: Set<string>;
  path: string[];
}

export interface DijkstraStep {
  current: string | null;
  distances: Record<string, number>;
  visited: Set<string>;
  unvisited: Set<string>;
  step: number;
  description: string;
}

export function dijkstra(
  nodes: Node[],
  edges: Edge[],
  startId: string,
  endId: string,
  onStep?: (step: DijkstraStep) => void
): DijkstraResult {
  const distances: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const visited = new Set<string>();
  const unvisited = new Set<string>();

  // Initialize distances
  nodes.forEach(node => {
    distances[node.id] = node.id === startId ? 0 : Infinity;
    previous[node.id] = null;
    unvisited.add(node.id);
  });

  // Create adjacency list
  const adjacencyList: Record<string, Array<{ nodeId: string; weight: number }>> = {};
  nodes.forEach(node => {
    adjacencyList[node.id] = [];
  });
  
  edges.forEach(edge => {
    adjacencyList[edge.from]?.push({ nodeId: edge.to, weight: edge.weight });
    adjacencyList[edge.to]?.push({ nodeId: edge.from, weight: edge.weight });
  });

  let stepCount = 0;

  while (unvisited.size > 0) {
    // Find unvisited node with minimum distance
    let current: string | null = null;
    let minDistance = Infinity;
    
    for (const nodeId of unvisited) {
      if (distances[nodeId] < minDistance) {
        minDistance = distances[nodeId];
        current = nodeId;
      }
    }

    if (!current || distances[current] === Infinity) break;

    // Call step callback
    if (onStep) {
      onStep({
        current,
        distances: { ...distances },
        visited: new Set(visited),
        unvisited: new Set(unvisited),
        step: ++stepCount,
        description: `Visiting node ${current} with distance ${distances[current]}`
      });
    }

    unvisited.delete(current);
    visited.add(current);

    if (current === endId) break;

    // Update distances to neighbors
    const neighbors = adjacencyList[current] || [];
    for (const { nodeId: neighbor, weight } of neighbors) {
      if (visited.has(neighbor)) continue;

      const tentativeDistance = distances[current] + weight;
      if (tentativeDistance < distances[neighbor]) {
        distances[neighbor] = tentativeDistance;
        previous[neighbor] = current;
      }
    }
  }

  // Reconstruct path
  const path: string[] = [];
  let current = endId;
  while (current !== null && previous[current] !== undefined) {
    path.unshift(current);
    current = previous[current];
  }
  if (current === startId) {
    path.unshift(startId);
  }

  return { distances, previous, visited, path };
}