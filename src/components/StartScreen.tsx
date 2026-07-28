'use client';

import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { useAudio } from '../hooks/useAudio';
import { User } from 'firebase/auth';

interface StartScreenProps {
  totalStars: number;
  currentLevel: number;
  onPlay: () => void;
  onOpenSettings: () => void;
  onOpenRoadmap: () => void;
  onOpenScoreboard: () => void;
  onOpenStars: () => void;
  onOpenDaily: () => void;
  onOpenAchievements: () => void;
  onOpenShop: () => void;
  user: User | null;
  onOpenProfile: () => void;
  username: string;
}

export default function StartScreen({
  totalStars,
  currentLevel,
  onPlay,
  onOpenSettings,
  onOpenRoadmap,
  onOpenScoreboard,
  onOpenStars,
  onOpenDaily,
  onOpenAchievements,
  onOpenShop,
  user,
  onOpenProfile,
  username,
}: StartScreenProps) {
  const { t } = useLocalization();
  const { playClick } = useAudio();

  return (
    <div id="start-screen" className="screen active">
      {/* Profile/Auth Button Overlay */}
      <div style={{ position: 'absolute', top: '1.2rem', left: '1.2rem', zIndex: 100 }}>
        <button 
          className="control-btn"
          style={{ 
            width: 'auto', 
            padding: '0.4rem 1rem', 
            borderRadius: '50px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-panel)'
          }}
          onClick={() => { playClick(); onOpenProfile(); }}
        >
          <i className="fa-solid fa-user"></i>
          <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>
            {user ? (username || (user.isAnonymous ? t('guest') : (user.displayName || t('profile')))) : t('sign_in')}
          </span>
        </button>
      </div>

      <div className="start-stars-display glass-panel">
        <i className="fa-solid fa-star"></i> <span id="start-total-stars">{totalStars}</span>
      </div>
      
      <h1 className="game-logo">Number <span className="accent-text">Quest</span></h1>
      <p className="game-subtitle">{t('subtitle')}</p>
      
      <div id="current-level-display" className="current-level-display">
        <span>{t('continue_level')}</span>{' '}
        <strong id="start-level-number">
          {t('level')} {currentLevel}
        </strong>
      </div>
      
      <div className="menu-buttons">
        <button 
          id="play-button" 
          className="btn btn-primary btn-glow" 
          onClick={onPlay}
        >
          <i className="fa-solid fa-play"></i> <span>{t('play')}</span>
        </button>
        <button 
          id="menu-settings-button" 
          className="btn btn-secondary" 
          onClick={onOpenSettings}
        >
          <i className="fa-solid fa-gear"></i> <span>{t('settings')}</span>
        </button>
      </div>
      
      <div className="menu-pill-buttons">
        <button 
          id="btn-menu-roadmap" 
          className="pill-btn" 
          onClick={() => { playClick(); onOpenRoadmap(); }}
        >
          <i className="fa-solid fa-map"></i> <span>{t('roadmap_tab')}</span>
        </button>
        <button 
          id="btn-menu-scoreboard" 
          className="pill-btn" 
          onClick={() => { playClick(); onOpenScoreboard(); }}
        >
          <i className="fa-solid fa-trophy"></i> <span>{t('scoreboard_tab')}</span>
        </button>
        <button 
          id="btn-menu-stars" 
          className="pill-btn" 
          onClick={() => { playClick(); onOpenStars(); }}
        >
          <i className="fa-solid fa-star"></i> <span>{t('stars_tab')}</span>
        </button>
        <button 
          id="btn-menu-daily" 
          className="pill-btn" 
          onClick={() => { playClick(); onOpenDaily(); }}
        >
          <i className="fa-solid fa-calendar-check"></i> <span>{t('daily_tab')}</span>
        </button>
        <button 
          id="btn-menu-achievements" 
          className="pill-btn" 
          onClick={() => { playClick(); onOpenAchievements(); }}
        >
          <i className="fa-solid fa-medal"></i> <span>{t('achievements_tab')}</span>
        </button>
        <button 
          id="btn-menu-shop" 
          className="pill-btn" 
          onClick={() => { playClick(); onOpenShop(); }}
        >
          <i className="fa-solid fa-shop"></i> <span>{t('shop_tab')}</span>
        </button>
      </div>
      
      <div className="menu-footer">v2.0</div>
    </div>
  );
}
