'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { useAudio } from '../hooks/useAudio';
import { HexNode, Connection, HistoryItem, DIFFICULTY_TIERS } from '../utils/types';
import { generatePuzzle, findSolutionPath, getDifficultyForLevel, calculateHintCost } from '../utils/gameEngine';
import { HintAdModal, AdPlaybackOverlay } from './Modals';

interface StarParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  rotationSpeed: number;
  isStar: boolean;
}

export interface WinDetails {
  elapsedTime: number;
  starsEarned: number;
  undoCount: number;
  resetCount: number;
  isPerfect: boolean;
  usedHint: boolean;
  failResetCount: number;
  difficulty: string;
  isDaily: boolean;
}

interface GameScreenProps {
  currentLevel: number;
  isDaily: boolean;
  dailySeed: number;
  totalStars: number;
  activeThemeStyle: string;
  onHome: () => void;
  onOpenSettings: () => void;
  onWin: (winDetails: WinDetails) => void;
  onLoss: () => void;
  onDeductStars: (amount: number) => void;
  onAddPerfectClear: () => void;
  tutorialActive: boolean;
  tutorialStep: number;
  onTutorialStepComplete: () => void;
}

export default function GameScreen({
  currentLevel,
  isDaily,
  dailySeed,
  totalStars,
  activeThemeStyle,
  onHome,
  onOpenSettings,
  onWin,
  onLoss,
  onDeductStars,
  onAddPerfectClear,
  tutorialActive,
  tutorialStep,
  onTutorialStepComplete,
}: GameScreenProps) {
  const { t, language } = useLocalization();
  const { playClick, playError, playSuccess } = useAudio();

  const boardContainerRef = useRef<HTMLDivElement>(null);
  const [boardSize, setBoardSize] = useState({ width: 340, height: 360 });

  // Game Board State
  const [gridNodes, setGridNodes] = useState<HexNode[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [startNodeId, setStartNodeId] = useState<number | null>(null);
  const [targetValue, setTargetValue] = useState<number>(0);

  // Gameplay Run State
  const [currentValue, setCurrentValue] = useState<number>(0);
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const [activeOperator, setActiveOperator] = useState<string>('+');
  const [movesLeft, setMovesLeft] = useState<number>(0);
  const [maxMoves, setMaxMoves] = useState<number>(0);
  const [visitedNodes, setVisitedNodes] = useState<Set<number>>(new Set());
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  // Undo & Reset Counts
  const [undoCount, setUndoCount] = useState(0);
  const [resetCount, setResetCount] = useState(0);
  const [usedHint, setUsedHint] = useState(false);
  const failResetCountRef = useRef(0);

  // Timer & Stars dimming
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [starsCount, setStarsCount] = useState(3);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Hints
  const [hintsUsedInCurrentLevel, setHintsUsedInCurrentLevel] = useState(0);
  const [hintMessage, setHintMessage] = useState<string>('');
  const [hintToastActive, setHintToastActive] = useState(false);
  const [flashingHintNodeId, setFlashingHintNodeId] = useState<number | null>(null);

  // Hint Ad Confirmation & Playback Modals
  const [isHintAdModalOpen, setIsHintAdModalOpen] = useState(false);
  const [isAdPlayingOverlayOpen, setIsAdPlayingOverlayOpen] = useState(false);

  // Perfect splash popup
  const [perfectSplashActive, setPerfectSplashActive] = useState(false);
  
  // Pulse animation state for current value
  const [isPulse, setIsPulse] = useState(false);

  const difficulty = isDaily ? 'HARD' : getDifficultyForLevel(currentLevel);
  const spec = DIFFICULTY_TIERS[difficulty];
  const currentHintCost = calculateHintCost(difficulty, hintsUsedInCurrentLevel);

  // Canvas-based particles system for level win celebration
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<StarParticle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  const triggerConfetti = (startX: number, startY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = boardSize.width;
    canvas.height = boardSize.height;

    const colors = ['#00f2fe', '#9b51e0', '#ff007f', '#10b981', '#ffd700'];
    const particles: StarParticle[] = [];

    for (let i = 0; i < 70; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      particles.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 3 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.015 + Math.random() * 0.015,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        isStar: Math.random() > 0.4
      });
    }

    particlesRef.current = particles;
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    tickParticles();
  };

  const drawStar = (
    ctx: CanvasRenderingContext2D, 
    cx: number, 
    cy: number, 
    spikes: number, 
    outerRadius: number, 
    innerRadius: number, 
    color: string, 
    alpha: number, 
    rotation: number
  ) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
    
    let rot = Math.PI / 2 * 3;
    let x = 0;
    let y = 0;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(0, -outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = Math.cos(rot) * outerRadius;
      y = Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = Math.cos(rot) * innerRadius;
      y = Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(0, -outerRadius);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const tickParticles = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const particles = particlesRef.current;
    const activeParticles: StarParticle[] = [];

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12; // gravity
      p.vx *= 0.98; // friction
      p.vy *= 0.98; // friction
      p.alpha -= p.decay;
      p.rotation += p.rotationSpeed;

      if (p.alpha > 0) {
        if (p.isStar) {
          drawStar(ctx, p.x, p.y, 5, p.size, p.size / 2.5, p.color, p.alpha, p.rotation);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        activeParticles.push(p);
      }
    }

    particlesRef.current = activeParticles;

    if (activeParticles.length > 0) {
      animationFrameRef.current = requestAnimationFrame(tickParticles);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animationFrameRef.current = null;
    }
  };

  // Clean up animation frames on unmount
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // 1. Handle Board Layout Size Calculation on Mount
  useEffect(() => {
    if (!boardContainerRef.current) return;
    const updateSize = () => {
      if (boardContainerRef.current) {
        setBoardSize({
          width: boardContainerRef.current.clientWidth || 340,
          height: boardContainerRef.current.clientHeight || 360
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // 2. Initialize and Generate Puzzle level
  useEffect(() => {
    if (boardSize.width === 0) return;
    setupNewLevel();
  }, [currentLevel, isDaily, dailySeed, boardSize.width]);

  const setupNewLevel = () => {
    const puzzle = generatePuzzle(currentLevel, isDaily, dailySeed, boardSize.width, boardSize.height);
    setGridNodes(puzzle.grid);
    setConnections(puzzle.connections);
    setStartNodeId(puzzle.startNodeId);
    setTargetValue(puzzle.targetValue);

    const startNode = puzzle.grid.find(n => n.id === puzzle.startNodeId)!;
    
    // Reset state
    setCurrentValue(startNode.val);
    setActiveNodeId(puzzle.startNodeId);
    setActiveOperator('+');
    
    const limit = isDaily ? 4 : (puzzle.metrics?.minSteps || spec.pathLen);
    setMovesLeft(limit);
    setMaxMoves(limit);
    
    setVisitedNodes(new Set([puzzle.startNodeId]));
    setHistory([]);
    setUndoCount(0);
    setResetCount(0);
    setUsedHint(false);
    setHintToastActive(false);
    setHintMessage('');
    setFlashingHintNodeId(null);

    // Start Timer
    startTimer();
  };

  // 3. Timer Logic
  const startTimer = () => {
    stopTimer();
    startTimeRef.current = Date.now();
    setElapsedSeconds(0);
    setStarsCount(3);

    timerRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setElapsedSeconds(elapsed);

      // Dim stars as threshold limits are exceeded
      if (elapsed >= spec.stars[3]) {
        setStarsCount((prev) => {
          if (prev === 3) {
            playError();
            return 2;
          }
          return prev;
        });
      }
      if (elapsed >= spec.stars[2]) {
        setStarsCount((prev) => {
          if (prev === 2) {
            playError();
            return 1;
          }
          return prev;
        });
      }
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopTimer();
  }, []);

  // 4. Node click handler
  const handleNodeClick = (nodeId: number) => {
    if (visitedNodes.has(nodeId)) {
      playError();
      return;
    }

    if (activeNodeId === null) return;

    // Get neighbors of active node
    const neighbors = connections
      .filter(c => c.from === activeNodeId || c.to === activeNodeId)
      .map(c => c.from === activeNodeId ? c.to : c.from);

    if (!neighbors.includes(nodeId)) {
      playError();
      return;
    }

    // Step verification during Tutorial
    if (tutorialActive) {
      if (tutorialStep !== 2) {
        playError();
        return;
      }
    }

    const nextNode = gridNodes.find(n => n.id === nodeId)!;
    const operand = nextNode.val;
    let result = currentValue;

    switch (activeOperator) {
      case '+': result += operand; break;
      case '-': result -= operand; break;
      case '*': result *= operand; break;
      case '/':
        if (operand === 0 || result % operand !== 0) {
          playError(); // Division must result in integers
          return;
        }
        result /= operand;
        break;
      default: break;
    }

    playClick();

    // Push state into history stack
    setHistory((prev) => [...prev, {
      nodeId: activeNodeId,
      value: currentValue,
      operator: activeOperator
    }]);

    // Update state
    setCurrentValue(result);
    setActiveNodeId(nodeId);
    setVisitedNodes((prev) => {
      const next = new Set(prev);
      next.add(nodeId);
      return next;
    });

    const newMovesLeft = movesLeft - 1;
    setMovesLeft(newMovesLeft);

    // Current value pulse animation trigger
    setIsPulse(true);
    setTimeout(() => setIsPulse(false), 300);

    // If tutorial step 2 was active, trigger progress
    if (tutorialActive && tutorialStep === 2) {
      onTutorialStepComplete();
    }

    // Check Win/Loss conditions
    if (result === targetValue) {
      stopTimer();
      handleWinProcess();
    } else if (newMovesLeft <= 0) {
      stopTimer();
      failResetCountRef.current += 1;
      setTimeout(() => {
        onLoss();
      }, 300);
    }
  };

  // Handle Win Progression
  const handleWinProcess = () => {
    playSuccess();

    // Trigger confetti star explosion from the final active node coordinates
    const winNode = currentPositionedNodes.find(n => n.id === activeNodeId);
    const startX = winNode ? winNode.x : boardSize.width / 2;
    const startY = winNode ? winNode.y : boardSize.height / 2;
    triggerConfetti(startX, startY);

    // Perfect clear calculation: no undo, no resets, and at least 1 move left under limit
    const isPerfect = undoCount === 0 && resetCount === 0 && movesLeft > 1;

    if (isPerfect && !isDaily) {
      onAddPerfectClear();
      setPerfectSplashActive(true);
      setTimeout(() => {
        setPerfectSplashActive(false);
      }, 2200);
    }

    setTimeout(() => {
      onWin({
        elapsedTime: elapsedSeconds,
        starsEarned: starsCount,
        undoCount,
        resetCount,
        isPerfect,
        usedHint,
        failResetCount: failResetCountRef.current,
        difficulty: difficulty,
        isDaily,
      });
    }, isPerfect ? 1500 : 300);
  };

  // Undo Last Move
  const handleUndo = () => {
    if (tutorialActive) return;
    if (history.length === 0) {
      playError();
      return;
    }

    playClick();
    const lastState = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));

    setVisitedNodes((prev) => {
      const next = new Set(prev);
      if (activeNodeId !== null) {
        next.delete(activeNodeId);
      }
      return next;
    });

    setActiveNodeId(lastState.nodeId);
    setCurrentValue(lastState.value);
    setMovesLeft((prev) => prev + 1);
    setUndoCount((prev) => prev + 1);
    setActiveOperator(lastState.operator);

    setIsPulse(true);
    setTimeout(() => setIsPulse(false), 300);
  };

  // Reset Level
  const handleReset = () => {
    if (tutorialActive) return;
    if (startNodeId === null) return;
    playClick();
    failResetCountRef.current += 1;
    
    // Restore start settings
    const startNode = gridNodes.find(n => n.id === startNodeId)!;
    setCurrentValue(startNode.val);
    setActiveNodeId(startNodeId);
    setActiveOperator('+');
    setMovesLeft(maxMoves);
    setVisitedNodes(new Set([startNodeId]));
    setHistory([]);
    setResetCount((prev) => prev + 1);
    setHintToastActive(false);
    setFlashingHintNodeId(null);
    setHintsUsedInCurrentLevel(0); // Reset hint count on level reset

    setIsPulse(true);
    setTimeout(() => setIsPulse(false), 300);
  };

  // Purchase Hint using BFS graph pathfinder & Tier-based Dynamic Cost
  const handleGetHint = () => {
    if (activeNodeId === null) return;
    const cost = currentHintCost;

    if (totalStars < cost) {
      playError();
      setHintMessage(
        language === 'tr' ? 
          `${t('insufficient_stars')} ${t('insufficient_stars_hint_desc')(cost)}` :
          `${t('insufficient_stars')} ${t('insufficient_stars_hint_desc')(cost)}`
      );
      setHintToastActive(true);
      return;
    }

    // Open confirmation modal
    setIsHintAdModalOpen(true);
  };

  // User confirmed "Watch Ad & Get Hint"
  const handleConfirmWatchAd = () => {
    setIsHintAdModalOpen(false);
    setIsAdPlayingOverlayOpen(true);
  };

  // 5-second ad playback completed -> grant hint
  const handleAdCompletedAndGrantHint = () => {
    setIsAdPlayingOverlayOpen(false);

    if (activeNodeId === null) return;
    const cost = currentHintCost;

    const solution = findSolutionPath(
      gridNodes,
      connections,
      activeNodeId,
      currentValue,
      targetValue,
      visitedNodes,
      movesLeft
    );

    if (solution && solution.length > 0) {
      // 1. Deduct star cost
      onDeductStars(cost);

      // 2. Trigger native AdMob reward video / WebView with Google Official Test Ad Unit ID
      try {
        if (typeof window !== 'undefined' && (window as any).ReactNativeWebView) {
          (window as any).ReactNativeWebView.postMessage(
            JSON.stringify({
              type: 'SHOW_REWARDED_AD',
              adUnitId: 'ca-app-pub-3940256099942544/5224354917',
              appId: 'ca-app-pub-3940256099942544~3347511713',
              cost,
              level: currentLevel
            })
          );
        }
      } catch (e) {
        console.error("AdMob WebView trigger error:", e);
      }

      // 3. Increment hints count for current level
      setHintsUsedInCurrentLevel((prev) => prev + 1);
      setUsedHint(true);
      playSuccess();

      const nextMove = solution[0];
      let opWord = '';
      if (language === 'tr') {
        opWord = nextMove.op === '+' ? 'toplama' : 
                 nextMove.op === '-' ? 'çıkarma' : 
                 nextMove.op === '*' ? 'çarpma' : 'bölme';
      } else {
        opWord = nextMove.op === '+' ? 'addition' : 
                 nextMove.op === '-' ? 'subtraction' : 
                 nextMove.op === '*' ? 'multiplication' : 'division';
      }

      setHintMessage(t('hint_desc')(nextMove.val, opWord, nextMove.op));
      setHintToastActive(true);
      
      // Flash node trigger
      setFlashingHintNodeId(nextMove.nodeId);
      setTimeout(() => {
        setFlashingHintNodeId(null);
      }, 3000);
    } else {
      playError();
      setHintMessage(t('no_solution_reachable'));
      setHintToastActive(true);
    }
  };

  const handleOperatorSelect = (op: string) => {
    playClick();
    setActiveOperator(op);

    // If tutorial step 1 is active and user chooses '+', proceed
    if (tutorialActive && tutorialStep === 1 && op === '+') {
      onTutorialStepComplete();
    }
  };

  // Determine neighboring nodes of active node
  const activeNeighbors = activeNodeId !== null 
    ? connections
        .filter(c => c.from === activeNodeId || c.to === activeNodeId)
        .map(c => c.from === activeNodeId ? c.to : c.from)
    : [];

  const getDifficultyBadgeClass = (diff: string) => {
    switch (diff) {
      case 'EASY': return 'badge-easy';
      case 'NORMAL': return 'badge-normal';
      case 'HARD': return 'badge-hard';
      case 'IMPOSSIBLE': return 'badge-impossible';
      case 'SUICIDE': return 'badge-suicide';
      default: return 'badge-easy';
    }
  };

  // Recalculate pixel coordinates on fly for responsive hexagon mapping
  const width = boardSize.width;
  const cx = width / 2;
  const cy = boardSize.height / 2;
  const hexR = Math.max(30, Math.min(38, Math.floor(width / (5 * 1.5))));
  const spacingX = hexR * 1.55;
  const spacingY = hexR * Math.sqrt(3);

  const getPositionedNodes = (): HexNode[] => {
    return gridNodes.map((n) => ({
      ...n,
      x: cx + spacingX * (n.q + n.r / 2),
      y: cy + spacingY * n.r
    }));
  };

  const currentPositionedNodes = getPositionedNodes();

  const getNodeClasses = (node: HexNode) => {
    const isVisited = visitedNodes.has(node.id);
    const isActive = node.id === activeNodeId;
    const isStart = node.id === startNodeId;
    const isClickable = !isVisited && activeNeighbors.includes(node.id);
    const isFlash = node.id === flashingHintNodeId;
    const isTutorialHighlight = tutorialActive && tutorialStep === 2 && isClickable;
    const isHighlight = isFlash || isTutorialHighlight || (tutorialActive && tutorialStep === 0 && isStart);

    let classes = 'hex-node';
    if (isStart) classes += ' start';
    if (isActive) classes += ' active';
    else if (isVisited) classes += ' visited';
    else if (isClickable) classes += ' clickable';
    else classes += ' unreachable';

    if (isHighlight) classes += ' tutorial-highlight';

    return classes;
  };

  return (
    <div id="game-screen" className="screen active">
      {/* HUD Header */}
      <header className="hud-header">
        <div className="hud-left">
          <div className="level-indicator">
            <span>{t('level')}</span> <span id="level-number">{isDaily ? 'Daily' : currentLevel}</span>
          </div>
          <div id="difficulty-badge" className={`badge ${getDifficultyBadgeClass(difficulty)}`}>
            {isDaily ? 'DAILY' : t(`difficulty_${difficulty.toLowerCase()}` as any)}
          </div>
        </div>
        
        <div className="hud-middle">
          <div className="stars-container">
            <i className={`fa-solid fa-star star ${starsCount >= 1 ? 'active' : 'fade'}`} id="star-1"></i>
            <i className={`fa-solid fa-star star ${starsCount >= 2 ? 'active' : 'fade'}`} id="star-2"></i>
            <i className={`fa-solid fa-star star ${starsCount >= 3 ? 'active' : 'fade'}`} id="star-3"></i>
          </div>
          <div className="timer-display">
            <i className="fa-regular fa-clock"></i>{' '}
            <span id="timer-text">
              {Math.floor(elapsedSeconds / 60).toString().padStart(2, '0')}:
              {(elapsedSeconds % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <div className="moves-display">
            <i className="fa-solid fa-route"></i>{' '}
            <span id="moves-text">
              {movesLeft}/{maxMoves}
            </span>
          </div>
        </div>

        <div className="hud-right">
          <div className="hud-stars-display">
            <i className="fa-solid fa-star"></i> <span id="game-total-stars">{totalStars}</span>
          </div>
          <button 
            id="game-settings-button" 
            className="icon-btn"
            onClick={() => { playClick(); onOpenSettings(); }}
          >
            <i className="fa-solid fa-gear"></i>
          </button>
        </div>
      </header>

      {/* Dynamic Hint Toast Panel */}
      <div id="hint-toast" className={`hint-toast-panel glass-panel ${hintToastActive ? 'active' : ''}`}>
        <div className="hint-toast-icon">
          <i className="fa-solid fa-lightbulb"></i>
        </div>
        <div 
          className="hint-toast-text" 
          id="hint-text"
          dangerouslySetInnerHTML={{ __html: hintMessage }}
        />
        <button 
          id="close-hint-btn" 
          className="hint-close-btn"
          onClick={() => { playClick(); setHintToastActive(false); }}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      {/* Target & Current Values Card */}
      <div className="hud-values-card glass-panel">
        <div className="val-box target-box">
          <div className="val-label">{t('target')}</div>
          <div className="val-num" id="target-value">{targetValue}</div>
        </div>
        <div className="val-divider"></div>
        <div className="val-box current-box">
          <div className="val-label">{t('current')}</div>
          <div className={`val-num ${isPulse ? 'pulse' : ''}`} id="current-value">{currentValue}</div>
        </div>
      </div>

      {/* Game Board (Honeycomb SVG/HTML) */}
      <div 
        ref={boardContainerRef}
        className="game-board-container" 
        id="board-container"
      >
        <canvas 
          ref={canvasRef} 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            pointerEvents: 'none', 
            zIndex: 40 
          }} 
        />
        <svg id="board-svg" className="board-lines">
          <defs>
            <linearGradient id="cyan-purple-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--neon-cyan)" />
              <stop offset="100%" stopColor="var(--neon-purple)" />
            </linearGradient>
          </defs>
          
          {currentPositionedNodes.length > 0 && connections.map((conn, idx) => {
            const fromN = currentPositionedNodes.find(n => n.id === conn.from)!;
            const toN = currentPositionedNodes.find(n => n.id === conn.to)!;
            
            // Check if connection is in active trace path
            let isActivePath = false;
            for (let k = 0; k < history.length; k++) {
              const prevId = k === 0 ? startNodeId : history[k - 1].nodeId;
              const currId = history[k].nodeId;
              if (
                (prevId === conn.from && currId === conn.to) ||
                (prevId === conn.to && currId === conn.from)
              ) {
                isActivePath = true;
                break;
              }
            }
            if (!isActivePath && history.length > 0 && activeNodeId !== null) {
              const lastHist = history[history.length - 1];
              if (
                (lastHist.nodeId === conn.from && activeNodeId === conn.to) ||
                (lastHist.nodeId === conn.to && activeNodeId === conn.from)
              ) {
                isActivePath = true;
              }
            }

            return (
              <line 
                key={idx}
                x1={fromN.x}
                y1={fromN.y}
                x2={toN.x}
                y2={toN.y}
                id={`line-${conn.from}-${conn.to}`}
                className={isActivePath ? 'active-path' : ''}
              />
            );
          })}
        </svg>
        
        <div id="board-nodes" className="board-nodes-container">
          {currentPositionedNodes.map((node) => {
            const isClickable = !visitedNodes.has(node.id) && activeNeighbors.includes(node.id);
            const isStart = node.id === startNodeId;

            return (
              <div 
                key={node.id}
                onClick={() => {
                  if (isClickable) {
                    handleNodeClick(node.id);
                  } else if (isStart && tutorialActive && tutorialStep === 0) {
                    playClick();
                    onTutorialStepComplete();
                  } else {
                    playError();
                  }
                }}
                className={getNodeClasses(node)}
                style={{
                  left: `${node.x}px`,
                  top: `${node.y}px`,
                }}
                data-id={node.id}
              >
                <div className="hex-inner">
                  <span className="hex-text">{node.val}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Control Buttons (Undo, Reset, Home, Hint) */}
      <div className="game-controls">
        <button 
          id="btn-home" 
          className="control-btn" 
          title="Ana Menü"
          onClick={() => { playClick(); onHome(); }}
        >
          <i className="fa-solid fa-house"></i>
        </button>
        <button 
          id="btn-hint" 
          className={`control-btn hint-btn ${totalStars < currentHintCost ? 'disabled' : ''}`} 
          title={language === 'tr' ? `İpucu (${currentHintCost} ⭐ + 🎬)` : `Hint (${currentHintCost} ⭐ + 🎬)`}
          onClick={handleGetHint}
          disabled={tutorialActive}
          style={{ position: 'relative' }}
        >
          <i className="fa-regular fa-lightbulb"></i>
          <span className="hint-cost-badge" style={{
            position: 'absolute',
            bottom: '-6px',
            fontSize: '0.62rem',
            fontWeight: 800,
            color: '#ffd700',
            backgroundColor: 'rgba(7, 9, 19, 0.95)',
            padding: '1px 5px',
            borderRadius: '8px',
            border: '1px solid rgba(255, 215, 0, 0.4)',
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 5px rgba(0,0,0,0.5)'
          }}>
            {currentHintCost}⭐
          </span>
        </button>
        <button 
          id="btn-undo" 
          className="control-btn" 
          title="Geri Al"
          onClick={handleUndo}
          disabled={tutorialActive}
        >
          <i className="fa-solid fa-rotate-left"></i>
        </button>
        <button 
          id="btn-reset" 
          className="control-btn" 
          title="Sıfırla"
          onClick={handleReset}
          disabled={tutorialActive}
        >
          <i className="fa-solid fa-arrow-rotate-right"></i>
        </button>
      </div>

      {/* Operator Selector Bar */}
      <div className={`operator-bar glass-panel ${tutorialActive && tutorialStep === 1 ? 'tutorial-highlight' : ''}`}>
        {[
          { op: '+', class: 'fa-solid fa-plus' },
          { op: '-', class: 'fa-solid fa-minus' },
          { op: '*', class: 'fa-solid fa-xmark' },
          { op: '/', class: 'fa-solid fa-divide' }
        ].map(({ op, class: iconClass }) => {
          const isActive = activeOperator === op;
          return (
            <button 
              key={op}
              onClick={() => handleOperatorSelect(op)}
              className={`op-btn ${isActive ? 'active' : ''}`}
              data-op={op}
            >
              <i className={iconClass}></i>
            </button>
          );
        })}
      </div>

      {/* Perfect Clear Splash Overlay */}
      <div id="perfect-splash" className={`perfect-splash-container ${perfectSplashActive ? 'active' : ''}`}>
        <div className="perfect-splash-text">
          <i className="fa-solid fa-crown"></i> {t('perfect_clear')}
          <div className="perfect-splash-sub">{t('perfect_bonus')}</div>
        </div>
      </div>

      {/* Hint Ad Confirmation Modal */}
      <HintAdModal
        isOpen={isHintAdModalOpen}
        onClose={() => setIsHintAdModalOpen(false)}
        onConfirmWatchAd={handleConfirmWatchAd}
        cost={currentHintCost}
        totalStars={totalStars}
      />

      {/* Ad Playback Video Player Overlay */}
      <AdPlaybackOverlay
        isOpen={isAdPlayingOverlayOpen}
        onAdComplete={handleAdCompletedAndGrantHint}
      />
    </div>
  );
}
