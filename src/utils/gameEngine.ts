import { Difficulty, DIFFICULTY_TIERS, HexNode, Connection, PuzzleData, PuzzleDifficultyMetrics } from './types';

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

export interface DifficultyTargetSpecs {
  difficulty: Difficulty;
  targetRating: number;
  minRating: number;
  maxRating: number;
  size: number;
  pathLen: number;
  allowedOperators: string[];
  startValMin: number;
  startValMax: number;
  maxOperand: number;
  minTargetVal: number;
}

export function calculatePuzzleDifficulty(
  gridSize: number,
  targetValue: number,
  solutionPath: SolutionStep[]
): PuzzleDifficultyMetrics {
  const minSteps = solutionPath.length;
  const stepScore = minSteps * 20;

  // Grid size score
  const gridSizeScore = Math.max(0, gridSize - 7) * 3;

  // Target magnitude score
  const targetMag = Math.abs(targetValue);
  const targetScore = Math.min(60, Math.floor(Math.log10(Math.max(1, targetMag)) * 18));

  // Operator complexity score
  const operatorsUsed = solutionPath.map(s => s.op);
  let opScore = 0;
  let hasPlusMinus = false;
  let hasMult = false;
  let hasDiv = false;

  for (const op of operatorsUsed) {
    if (op === '+' || op === '-') {
      opScore += 2;
      hasPlusMinus = true;
    } else if (op === '*') {
      opScore += 12;
      hasMult = true;
    } else if (op === '/') {
      opScore += 18;
      hasDiv = true;
    }
  }

  // Operator diversity bonus
  if ((hasMult || hasDiv) && hasPlusMinus) {
    opScore += 10;
  }
  if (hasMult && hasDiv) {
    opScore += 15;
  }

  const totalRating = stepScore + gridSizeScore + targetScore + opScore;

  return {
    totalRating,
    minSteps,
    gridSize,
    targetValue,
    operatorsUsed
  };
}

export function getTargetDifficultyRange(level: number): DifficultyTargetSpecs {
  const difficulty = getDifficultyForLevel(level);

  let baseRating = 40;
  let size = 7;
  let pathLen = 2;
  let allowedOperators = ['+', '-'];
  let startValMin = 2;
  let startValMax = 9;
  let maxOperand = 12;
  let minTargetVal = 5;

  if (difficulty === 'EASY') {
    baseRating = 40;
    size = 7;
    pathLen = level <= 25 ? 2 : 3;
    allowedOperators = ['+', '-'];
    startValMin = 2;
    startValMax = 10;
    maxOperand = 15;
    minTargetVal = 5;
  } else if (difficulty === 'NORMAL') {
    baseRating = 85;
    size = 10;
    pathLen = level <= 75 ? 3 : 4;
    allowedOperators = ['+', '-', '*'];
    startValMin = 3;
    startValMax = 12;
    maxOperand = 20;
    minTargetVal = 30;
  } else if (difficulty === 'HARD') {
    baseRating = 165;
    size = level <= 125 ? 12 : 14;
    pathLen = level <= 125 ? 4 : 5;
    allowedOperators = ['+', '-', '*', '/'];
    startValMin = 5;
    startValMax = 20;
    maxOperand = 30;
    minTargetVal = 80;
  } else if (difficulty === 'IMPOSSIBLE') {
    baseRating = 320;
    size = level <= 175 ? 15 : 16;
    pathLen = 5;
    allowedOperators = ['+', '-', '*', '/'];
    startValMin = 10;
    startValMax = 30;
    maxOperand = 40;
    minTargetVal = 200;
  } else { // SUICIDE (201+)
    baseRating = 620;
    size = 19;
    pathLen = 6;
    allowedOperators = ['+', '-', '*', '/'];
    startValMin = 15;
    startValMax = 50;
    maxOperand = 60;
    minTargetVal = 500;
  }

  // Base growth within the 50-level tier (1.5% per level above tier minimum)
  const tierMinLvl = DIFFICULTY_TIERS[difficulty].minLvl;
  const levelInTier = Math.max(0, level - tierMinLvl);
  const targetRating = Math.round(baseRating * (1 + 0.015 * levelInTier));

  // Tolerance bounds around target rating
  let minTolerance = 0.75;
  let maxTolerance = 1.25;
  if (difficulty === 'HARD' || difficulty === 'IMPOSSIBLE') {
    minTolerance = 0.80;
    maxTolerance = 1.20;
  }

  const minRating = Math.floor(targetRating * minTolerance);
  const maxRating = Math.ceil(targetRating * maxTolerance);

  return {
    difficulty,
    targetRating,
    minRating,
    maxRating,
    size,
    pathLen,
    allowedOperators,
    startValMin,
    startValMax,
    maxOperand,
    minTargetVal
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

export function generatePuzzle(
  level: number,
  isDaily: boolean,
  dailySeed: number,
  width: number,
  height: number
): PuzzleData {
  const targetSpecs = getTargetDifficultyRange(level);
  const difficulty = isDaily ? 'HARD' : targetSpecs.difficulty;
  const size = isDaily ? 12 : targetSpecs.size;
  const pathLen = isDaily ? 4 : targetSpecs.pathLen;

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

  // 2. Map axial coordinates to screen pixels
  const cx = width / 2;
  const cy = height / 2;
  const hexR = Math.max(30, Math.min(38, Math.floor(width / (5 * 1.5))));
  const spacingX = hexR * 1.5;
  const spacingY = hexR * Math.sqrt(3);

  const gridTemplate: HexNode[] = gridCoords.map((coord, i) => ({
    id: i,
    q: coord.q,
    r: coord.r,
    val: 0,
    x: cx + spacingX * (coord.q + coord.r / 2),
    y: cy + spacingY * coord.r
  }));

  // Build connections (adjacent neighbors in hex grid)
  const connections: Connection[] = [];
  for (let i = 0; i < gridTemplate.length; i++) {
    for (let j = i + 1; j < gridTemplate.length; j++) {
      const n1 = gridTemplate[i];
      const n2 = gridTemplate[j];
      const dq = n1.q - n2.q;
      const dr = n1.r - n2.r;
      if ((Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2 === 1) {
        connections.push({ from: n1.id, to: n2.id });
      }
    }
  }

  // 3. Solvability Walk Generator & Background Retry Loop for Difficulty Matching
  let retryAttempts = 0;
  const maxRetries = isDaily ? 50 : 200;

  let bestPuzzle: PuzzleData | null = null;
  let minRatingDiff = Infinity;

  while (retryAttempts < maxRetries) {
    retryAttempts++;

    // Clone grid template
    const grid: HexNode[] = gridTemplate.map(n => ({ ...n, val: 0 }));

    // Pick start node
    const startNode = grid[Math.floor(getRandom() * grid.length)];
    const startNodeId = startNode.id;

    // Pick start value
    const startValMin = isDaily ? 5 : targetSpecs.startValMin;
    const startValMax = isDaily ? 15 : targetSpecs.startValMax;
    const startVal = Math.floor(getRandom() * (startValMax - startValMin + 1)) + startValMin;
    startNode.val = startVal;

    let path: number[] = [startNodeId];
    let pathVals: number[] = [startVal];
    let currentWalkNode = startNodeId;
    let operators = isDaily ? ['+', '-', '*'] : targetSpecs.allowedOperators;

    let walkSuccessful = true;
    for (let s = 0; s < pathLen; s++) {
      const nodeNum = currentWalkNode;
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
        if (difficulty === 'HARD') maxMult = 5;
        if (difficulty === 'IMPOSSIBLE') maxMult = 6;
        if (difficulty === 'SUICIDE') maxMult = 8;
        opVal = Math.floor(getRandom() * (maxMult - 1)) + 2;
        nextResult = prevVal * opVal;
      } else if (op === '/') {
        // Find divisors of prevVal (greater than 1)
        const divisors: number[] = [];
        for (let d = 2; d <= Math.min(10, prevVal); d++) {
          if (prevVal % d === 0) divisors.push(d);
        }
        if (divisors.length > 0) {
          opVal = divisors[Math.floor(getRandom() * divisors.length)];
          nextResult = prevVal / opVal;
        } else {
          // Fallback to '+'
          opVal = Math.floor(getRandom() * 10) + 1;
          nextResult = prevVal + opVal;
        }
      } else if (op === '+') {
        let maxAdd = targetSpecs.maxOperand;
        opVal = Math.floor(getRandom() * maxAdd) + 1;
        nextResult = prevVal + opVal;
      } else { // '-'
        let maxSub = Math.max(5, prevVal - 1);
        opVal = Math.floor(getRandom() * Math.min(maxSub, targetSpecs.maxOperand)) + 1;
        nextResult = prevVal - opVal;
      }

      nextNode.val = opVal;
      path.push(nextNodeId);
      pathVals.push(nextResult);
      currentWalkNode = nextNodeId;
    }

    if (!walkSuccessful) continue;

    const targetValue = pathVals[pathVals.length - 1];
    if (targetValue <= 0 || targetValue < targetSpecs.minTargetVal) continue;

    // Fill remaining empty nodes with random distractors
    grid.forEach(node => {
      if (node.val === 0) {
        let maxRand = targetSpecs.maxOperand;
        node.val = Math.floor(getRandom() * maxRand) + 1;
      }
    });

    // 4. Verification and Solution Finding
    const solution = findSolutionPath(
      grid,
      connections,
      startNodeId,
      startVal,
      targetValue,
      new Set([startNodeId]),
      pathLen + 1
    );

    if (!solution) continue;

    const metrics = calculatePuzzleDifficulty(grid.length, targetValue, solution);
    const candidatePuzzle: PuzzleData = {
      grid,
      connections,
      startNodeId,
      targetValue,
      difficultyRating: metrics.totalRating,
      metrics
    };

    // Calculate rating difference from level target
    const diff = Math.abs(metrics.totalRating - targetSpecs.targetRating);
    if (diff < minRatingDiff) {
      minRatingDiff = diff;
      bestPuzzle = candidatePuzzle;
    }

    // Daily mode bypasses tier bounds check
    if (isDaily) {
      return candidatePuzzle;
    }

    // 5. Tier & Rating Filter Check
    const hasForbiddenOp = difficulty === 'EASY' && metrics.operatorsUsed.some(op => op === '*' || op === '/');
    const missingRequiredOp = (difficulty === 'HARD' || difficulty === 'IMPOSSIBLE') && !metrics.operatorsUsed.some(op => op === '*' || op === '/');

    if (hasForbiddenOp || missingRequiredOp) {
      continue;
    }

    if (metrics.totalRating >= targetSpecs.minRating && metrics.totalRating <= targetSpecs.maxRating) {
      // Puzzle passed all validation filters!
      return candidatePuzzle;
    }
  }

  // Return best matched candidate if retry loop ends
  return bestPuzzle!;
}
