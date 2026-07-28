import { Difficulty, DIFFICULTY_TIERS, HexNode, Connection } from './types';

// Linear Congruential Generator (LCG) for deterministic Daily Challenges
export class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (1103515245 * this.seed + 12345) % 2147483648;
    return this.seed / 2147483648;
  }
}

export function getDailySeed(): number {
  const dateStr = new Date().toDateString();
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = dateStr.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export const BASE_HINT_COSTS: Record<Difficulty, number> = {
  EASY: 10,
  NORMAL: 15,
  HARD: 20,
  IMPOSSIBLE: 25,
  SUICIDE: 30,
};

export function calculateHintCost(difficulty: Difficulty, hintsUsedInCurrentLevel: number): number {
  const baseCost = BASE_HINT_COSTS[difficulty] || 15;
  return baseCost * (hintsUsedInCurrentLevel + 1);
}

export function getDifficultyForLevel(level: number): Difficulty {
  for (const [key, val] of Object.entries(DIFFICULTY_TIERS)) {
    if (level >= val.minLvl && level <= val.maxLvl) {
      return key as Difficulty;
    }
  }
  return 'SUICIDE';
}

interface PuzzleData {
  grid: HexNode[];
  connections: Connection[];
  startNodeId: number;
  targetValue: number;
}

export function generatePuzzle(
  level: number,
  isDaily: boolean,
  dailySeed: number,
  width: number,
  height: number
): PuzzleData {
  const difficulty = isDaily ? 'HARD' : getDifficultyForLevel(level);
  const spec = DIFFICULTY_TIERS[difficulty];
  const size = spec.size;
  const pathLen = isDaily ? 4 : spec.pathLen;

  // LCG Setup if Daily, otherwise standard Math.random
  const randSource = isDaily ? new SeededRandom(dailySeed) : null;
  const getRandom = () => (randSource ? randSource.next() : Math.random());

  // 1. Generate axial coordinates (q, r) using BFS from center (0,0)
  const gridCoords: { q: number; r: number }[] = [{ q: 0, r: 0 }];
  const neighborsOffset = [
    { q: 1, r: 0 }, { q: 1, r: -1 }, { q: 0, r: -1 },
    { q: -1, r: 0 }, { q: -1, r: 1 }, { q: 0, r: 1 }
  ];

  const queue: { q: number; r: number }[] = [{ q: 0, r: 0 }];
  const visitedCoords = new Set<string>(["0,0"]);

  while (gridCoords.length < size && queue.length > 0) {
    const curr = queue.shift()!;
    // Randomize neighbors offsets to make it look organic
    const offsets = [...neighborsOffset].sort(() => getRandom() - 0.5);

    for (const offset of offsets) {
      const nq = curr.q + offset.q;
      const nr = curr.r + offset.r;
      const key = `${nq},${nr}`;

      if (!visitedCoords.has(key)) {
        visitedCoords.add(key);
        const newCoord = { q: nq, r: nr };
        gridCoords.push(newCoord);
        queue.push(newCoord);

        if (gridCoords.length >= size) break;
      }
    }
  }

  // 2. Map axial coordinates to screen pixels (using board container size)
  const cx = width / 2;
  const cy = height / 2;
  const hexR = Math.max(30, Math.min(38, Math.floor(width / (5 * 1.5))));
  const spacingX = hexR * 1.5;
  const spacingY = hexR * Math.sqrt(3);

  const grid: HexNode[] = gridCoords.map((coord, i) => ({
    id: i,
    q: coord.q,
    r: coord.r,
    val: 0,
    x: cx + spacingX * (coord.q + coord.r / 2),
    y: cy + spacingY * coord.r
  }));

  // Build connections (adjacent neighbors in hex grid)
  const connections: Connection[] = [];
  for (let i = 0; i < grid.length; i++) {
    for (let j = i + 1; j < grid.length; j++) {
      const n1 = grid[i];
      const n2 = grid[j];
      const dq = n1.q - n2.q;
      const dr = n1.r - n2.r;
      // Axial distance formula
      if ((Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2 === 1) {
        connections.push({ from: n1.id, to: n2.id });
      }
    }
  }

  // 3. Solvability Walk Generator
  let attempts = 0;
  let targetMet = false;
  let path: number[] = [];
  let pathVals: number[] = [];
  let startNodeId = 0;
  let targetValue = 0;

  while (!targetMet && attempts < 500) {
    attempts++;
    // Clear temp values
    grid.forEach(n => n.val = 0);

    // Pick start node
    const startNode = grid[Math.floor(getRandom() * grid.length)];
    startNodeId = startNode.id;
    path = [startNodeId];

    // Determine start value based on difficulty
    let startValMin = 2;
    let startValMax = 9;
    if (difficulty === 'IMPOSSIBLE') {
      startValMin = 5;
      startValMax = 15;
    } else if (difficulty === 'SUICIDE') {
      startValMin = 10;
      startValMax = 30;
    }
    const startVal = Math.floor(getRandom() * (startValMax - startValMin + 1)) + startValMin;
    startNode.val = startVal;
    pathVals = [startVal];

    let currentWalkNode = startNodeId;
    let operators = ['+', '-', '*'];
    if (difficulty === 'IMPOSSIBLE' || difficulty === 'SUICIDE') {
      operators = ['+', '+', '-', '*', '*']; // Bias towards growth
    }

    let walkSuccessful = true;
    for (let s = 0; s < pathLen; s++) {
      const nodeNum = currentWalkNode; // local copy for closure
      const neighbors = connections
        .filter(c => c.from === nodeNum || c.to === nodeNum)
        .map(c => c.from === nodeNum ? c.to : c.from)
        .filter(nid => !path.includes(nid));

      if (neighbors.length === 0) {
        walkSuccessful = false;
        break;
      }

      const nextNodeId = neighbors[Math.floor(getRandom() * neighbors.length)];
      const nextNode = grid.find(n => n.id === nextNodeId)!;

      const op = operators[Math.floor(getRandom() * operators.length)];
      let opVal = 0;
      let nextResult = 0;
      const prevVal = pathVals[pathVals.length - 1];

      if (op === '*') {
        let maxMult = 4;
        if (difficulty === 'IMPOSSIBLE') maxMult = 5;
        if (difficulty === 'SUICIDE') maxMult = 6;
        opVal = Math.floor(getRandom() * (maxMult - 1)) + 2;
        nextResult = prevVal * opVal;
      } else if (op === '+') {
        let maxAdd = 12;
        if (difficulty === 'IMPOSSIBLE') maxAdd = 25;
        if (difficulty === 'SUICIDE') maxAdd = 50;
        opVal = Math.floor(getRandom() * maxAdd) + 1;
        nextResult = prevVal + opVal;
      } else { // '-'
        let maxSub = Math.max(5, prevVal - 1);
        if (difficulty === 'IMPOSSIBLE') maxSub = Math.min(maxSub, 30);
        if (difficulty === 'SUICIDE') maxSub = Math.min(maxSub, 50);
        opVal = Math.floor(getRandom() * maxSub) + 1;
        nextResult = prevVal - opVal;
      }

      nextNode.val = opVal;
      path.push(nextNodeId);
      pathVals.push(nextResult);
      currentWalkNode = nextNodeId;
    }

    if (walkSuccessful) {
      const finalVal = pathVals[pathVals.length - 1];
      if (difficulty === 'IMPOSSIBLE' && finalVal >= 100) {
        targetMet = true;
      } else if (difficulty === 'SUICIDE' && finalVal >= 1000) {
        targetMet = true;
      } else if (difficulty !== 'IMPOSSIBLE' && difficulty !== 'SUICIDE') {
        targetMet = true;
      }
      if (targetMet) {
        targetValue = finalVal;
      }
    }
  }

  if (!targetMet) {
    targetValue = pathVals[pathVals.length - 1];
  }

  // Fill in the remaining empty nodes with random values
  grid.forEach(node => {
    if (node.val === 0) {
      let maxRand = 10;
      if (difficulty === 'IMPOSSIBLE') maxRand = 20;
      if (difficulty === 'SUICIDE') maxRand = 30;
      node.val = Math.floor(getRandom() * maxRand) + 1;
    }
  });

  return {
    grid,
    connections,
    startNodeId,
    targetValue
  };
}

export interface SolutionStep {
  nodeId: number;
  op: string;
  val: number;
}

export function findSolutionPath(
  grid: HexNode[],
  connections: Connection[],
  activeNodeId: number,
  currentValue: number,
  targetValue: number,
  visited: Set<number>,
  movesLeft: number
): SolutionStep[] | null {
  // BFS path finding to target
  interface QueueItem {
    nodeId: number;
    val: number;
    visited: Set<number>;
    path: SolutionStep[];
  }

  const queue: QueueItem[] = [{
    nodeId: activeNodeId,
    val: currentValue,
    visited: new Set(visited),
    path: []
  }];

  while (queue.length > 0) {
    const curr = queue.shift()!;

    if (curr.val === targetValue) {
      return curr.path;
    }

    if (curr.path.length >= movesLeft) {
      continue;
    }

    // Unvisited adjacent nodes
    const neighbors = connections
      .filter(c => c.from === curr.nodeId || c.to === curr.nodeId)
      .map(c => c.from === curr.nodeId ? c.to : c.from)
      .filter(nid => !curr.visited.has(nid));

    for (const nextId of neighbors) {
      const nextNode = grid.find(n => n.id === nextId);
      if (!nextNode) continue;
      const operand = nextNode.val;

      const ops = ['+', '-', '*', '/'];
      for (const op of ops) {
        let nextVal = curr.val;
        let isValid = true;

        switch (op) {
          case '+': nextVal += operand; break;
          case '-': nextVal -= operand; break;
          case '*': nextVal *= operand; break;
          case '/':
            if (operand === 0 || curr.val % operand !== 0) {
              isValid = false;
            } else {
              nextVal /= operand;
            }
            break;
        }

        if (isValid) {
          const nextVisited = new Set(curr.visited);
          nextVisited.add(nextId);

          const nextPath = curr.path.concat([{ nodeId: nextId, op, val: operand }]);

          queue.push({
            nodeId: nextId,
            val: nextVal,
            visited: nextVisited,
            path: nextPath
          });
        }
      }
    }
  }

  return null;
}
