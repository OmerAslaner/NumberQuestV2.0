'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { useAudio } from '../hooks/useAudio';
import { getDifficultyForLevel } from '../utils/gameEngine';

interface RoadmapScreenProps {
  currentLevel: number;
  maxUnlockedLevel: number;
  levelStars: Record<number, number>;
  onBack: () => void;
  onSelectLevel: (levelNum: number) => void;
}

export default function RoadmapScreen({
  currentLevel,
  maxUnlockedLevel,
  levelStars,
  onBack,
  onSelectLevel,
}: RoadmapScreenProps) {
  const { t } = useLocalization();
  const { playClick } = useAudio();

  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleDifficulty, setVisibleDifficulty] = useState('EASY');

  const totalLevels = 250;
  const spacingY = 90;
  const totalHeight = totalLevels * spacingY + 120;

  const [coords, setCoords] = useState<{ level: number; x: number; y: number }[]>([]);
  const [pathD, setPathD] = useState('');

  useEffect(() => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth || 340;
    const cx = width / 2;
    const amp = Math.min(80, width * 0.22); // sine wave amplitude

    const tempCoords: { level: number; x: number; y: number }[] = [];
    let tempPathD = '';

    for (let l = 1; l <= totalLevels; l++) {
      const y = totalHeight - l * spacingY - 50;
      const x = cx + Math.sin(l * 0.72) * amp;
      tempCoords.push({ level: l, x, y });

      if (l === 1) {
        tempPathD += `M ${x} ${y}`;
      } else {
        const prev = tempCoords[tempCoords.length - 2];
        const cpY = (prev.y + y) / 2;
        tempPathD += ` C ${prev.x} ${cpY}, ${x} ${cpY}, ${x} ${y}`;
      }
    }

    setCoords(tempCoords);
    setPathD(tempPathD);

    // Scroll to center the current level node
    const activeCoord = tempCoords.find(c => c.level === currentLevel);
    if (activeCoord) {
      setTimeout(() => {
        if (containerRef.current) {
          containerRef.current.scrollTop = activeCoord.y - containerRef.current.clientHeight / 2;
        }
      }, 100);
    }
  }, [currentLevel]);

  const handleScroll = () => {
    if (!containerRef.current || coords.length === 0) return;
    const container = containerRef.current;
    const centerY = container.scrollTop + container.clientHeight / 2;

    let closest = coords[0];
    let minDist = Math.abs(coords[0].y - centerY);

    for (let i = 1; i < coords.length; i++) {
      const dist = Math.abs(coords[i].y - centerY);
      if (dist < minDist) {
        minDist = dist;
        closest = coords[i];
      }
    }

    const diff = getDifficultyForLevel(closest.level);
    setVisibleDifficulty(diff);
  };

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

  const getScrollContainerBgClass = (diff: string) => {
    switch (diff) {
      case 'EASY': return 'bg-easy';
      case 'NORMAL': return 'bg-normal';
      case 'HARD': return 'bg-hard';
      case 'IMPOSSIBLE': return 'bg-impossible';
      case 'SUICIDE': return 'bg-suicide';
      default: return 'bg-easy';
    }
  };

  const getNodeClass = (l: number, diff: string) => {
    const isLocked = l > maxUnlockedLevel;
    const isActive = l === currentLevel;
    let base = 'roadmap-node ';

    if (isLocked) {
      return base + 'locked';
    }

    if (isActive) {
      base += 'active-node ';
    }

    switch (diff) {
      case 'EASY': return base + 'easy-node';
      case 'NORMAL': return base + 'normal-node';
      case 'HARD': return base + 'hard-node';
      case 'IMPOSSIBLE': return base + 'impossible-node';
      case 'SUICIDE': return base + 'suicide-node';
      default: return base + 'easy-node';
    }
  };

  return (
    <div id="roadmap-screen" className="screen active">
      <header className="hud-header">
        <button 
          id="btn-roadmap-back" 
          className="icon-btn" 
          title="Geri"
          onClick={() => { playClick(); onBack(); }}
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="level-indicator">
          <span>{t('roadmap_title')}</span>
        </div>
        <div className="hud-right">
          <div 
            id="roadmap-theme-badge" 
            className={`badge ${getDifficultyBadgeClass(visibleDifficulty)}`}
          >
            {t(`difficulty_${visibleDifficulty.toLowerCase()}` as any)}
          </div>
        </div>
      </header>

      <div 
        ref={containerRef}
        onScroll={handleScroll}
        id="roadmap-scroll-container" 
        className={`roadmap-scroll-container glass-panel ${getScrollContainerBgClass(visibleDifficulty)}`}
      >
        {pathD && (
          <svg id="roadmap-svg-path" className="roadmap-svg-path" style={{ height: `${totalHeight}px` }}>
            <path d={pathD} />
          </svg>
        )}

        <div id="roadmap-nodes-container" className="roadmap-nodes-container" style={{ height: `${totalHeight}px` }}>
          {coords.map((coord) => {
            const l = coord.level;
            const diff = getDifficultyForLevel(l);
            const isLocked = l > maxUnlockedLevel;
            const starsEarned = levelStars[l] || 0;
            const showStars = !isLocked && (l <= maxUnlockedLevel - 1 || starsEarned > 0);

            return (
              <div 
                key={l}
                onClick={() => {
                  if (!isLocked) {
                    playClick();
                    onSelectLevel(l);
                  }
                }}
                className={getNodeClass(l, diff)}
                style={{
                  left: `${coord.x}px`,
                  top: `${coord.y}px`,
                }}
              >
                <span className="node-num">{l}</span>

                {showStars && (
                  <div className="node-stars">
                    <i className={`fa-solid fa-star ${starsEarned >= 1 ? 'filled' : ''}`}></i>
                    <i className={`fa-solid fa-star ${starsEarned >= 2 ? 'filled' : ''}`}></i>
                    <i className={`fa-solid fa-star ${starsEarned >= 3 ? 'filled' : ''}`}></i>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
