'use client';

import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { useAudio } from '../hooks/useAudio';
import { SHOP_THEMES, ACHIEVEMENTS_LIST, ShopTheme, Achievement } from '../utils/types';
import { User } from 'firebase/auth';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db, registerWithEmail, loginWithEmail, linkEmailAccount, loginWithGoogleCredential } from '../utils/firebase';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// 1. Settings Modal Overlay
interface SettingsModalProps extends ModalProps {
  language: 'tr' | 'en';
  setLanguage: (lang: 'tr' | 'en') => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  onResetProgress: () => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  language,
  setLanguage,
  theme,
  setTheme,
  onResetProgress,
}: SettingsModalProps) {
  const { t } = useLocalization();
  const { bgmVolume, sfxVolume, setBgmVolume, setSfxVolume, playClick } = useAudio();

  if (!isOpen) return null;

  return (
    <div id="settings-modal" className="overlay-screen active">
      <div className="settings-card glass-panel">
        <div className="settings-header">
          <h2>{t('settings_title')}</h2>
          <button 
            id="close-settings-btn" 
            className="icon-btn"
            onClick={() => { playClick(); onClose(); }}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        
        <div className="settings-body">
          <div className="setting-item">
            <label>
              <i className="fa-solid fa-language"></i> <span>{t('setting_language')}</span>
            </label>
            <button 
              id="lang-toggle-btn" 
              className="btn btn-secondary btn-sm"
              onClick={() => { playClick(); setLanguage(language === 'tr' ? 'en' : 'tr'); }}
            >
              {language.toUpperCase()}
            </button>
          </div>

          <div className="setting-item">
            <label>
              <i className="fa-solid fa-palette"></i> <span>{t('setting_theme')}</span>
            </label>
            <div className="theme-toggle-container">
              <span>{t('theme_light')}</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  id="theme-switch"
                  checked={theme === 'dark'}
                  onChange={(e) => { playClick(); setTheme(e.target.checked ? 'dark' : 'light'); }}
                />
                <span className="slider round"></span>
              </label>
              <span>{t('theme_dark')}</span>
            </div>
          </div>

          <div className="setting-item flex-col">
            <div className="slider-label">
              <span>
                <i className="fa-solid fa-music"></i> <span>{t('setting_bgm')}</span>
              </span>
              <span id="bgm-val">{bgmVolume}%</span>
            </div>
            <input 
              type="range" 
              id="bgm-slider" 
              min="0" 
              max="100" 
              value={bgmVolume}
              onChange={(e) => setBgmVolume(parseInt(e.target.value))}
              className="neon-slider purple-slider"
            />
          </div>

          <div className="setting-item flex-col">
            <div className="slider-label">
              <span>
                <i className="fa-solid fa-volume-high"></i> <span>{t('setting_sfx')}</span>
              </span>
              <span id="sfx-val">{sfxVolume}%</span>
            </div>
            <input 
              type="range" 
              id="sfx-slider" 
              min="0" 
              max="100" 
              value={sfxVolume}
              onChange={(e) => setSfxVolume(parseInt(e.target.value))}
              className="neon-slider cyan-slider"
            />
          </div>
        </div>

        <div className="settings-footer">
          <button 
            id="reset-progress-btn" 
            className="btn btn-danger btn-sm"
            onClick={onResetProgress}
          >
            <i className="fa-solid fa-trash-can"></i> <span>{t('reset_progress')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 2. Scoreboard Modal
export function ScoreboardModal({ isOpen, onClose, currentUserId }: ModalProps & { currentUserId?: string }) {
  const { t } = useLocalization();
  const { playClick } = useAudio();
  const [loading, setLoading] = React.useState(true);
  const [players, setPlayers] = React.useState<any[]>([]);

  React.useEffect(() => {
    if (!isOpen) return;

    const fetchScoreboard = async () => {
      setLoading(true);
      try {
        const q = query(
          collection(db, 'leaderboard'),
          orderBy('level', 'desc'),
          limit(100)
        );
        const querySnapshot = await getDocs(q);
        const list: any[] = [];
        querySnapshot.forEach((doc) => {
          list.push(doc.data());
        });
        setPlayers(list);
      } catch (error) {
        console.error("Error fetching scoreboard: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchScoreboard();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div id="scoreboard-modal" className="overlay-screen active">
      <div className="modal-content glass-panel" style={{ maxWidth: '500px', width: '95%', maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
        <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '10px' }}>
          <h2>
            <i className="fa-solid fa-trophy accent-text" style={{ marginRight: '8px', color: '#ffd700' }}></i>
            <span>{t('scoreboard_title')}</span>
          </h2>
          <button 
            className="icon-btn"
            onClick={() => { playClick(); onClose(); }}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        
        {/* Table Header */}
        {!loading && players.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 15px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#94a3b8', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <div style={{ flex: '0 0 50px', textAlign: 'center' }}>Sıra</div>
            <div style={{ flex: 1, paddingLeft: '15px' }}>Oyuncu Adı</div>
            <div style={{ flex: '0 0 80px', textAlign: 'right' }}>Seviye</div>
          </div>
        )}

        <div className="modal-body" style={{ flex: 1, overflowY: 'auto', padding: '10px 0', marginTop: '5px' }}>
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 0' }}>
              <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '2.5rem', color: 'var(--neon-cyan)', marginBottom: '15px' }}></i>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{t('scoreboard_loading')}</p>
            </div>
          ) : players.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8' }}>
              <p>{t('scoreboard_empty')}</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '0 5px' }}>
              {players.map((player, index) => {
                const rank = index + 1;
                const isCurrentUser = player.uid === currentUserId;

                const rowStyle: React.CSSProperties = {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 15px',
                  borderRadius: '10px',
                  background: isCurrentUser ? 'rgba(56, 189, 248, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                  border: isCurrentUser ? '1.5px solid var(--neon-cyan)' : '1px solid rgba(255, 255, 255, 0.04)',
                  boxShadow: isCurrentUser ? '0 0 10px rgba(56, 189, 248, 0.25)' : 'none',
                  transition: 'all 0.2s'
                };

                return (
                  <div key={player.uid || index} style={rowStyle}>
                    {/* Rank column */}
                    <div style={{ flex: '0 0 50px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      {rank === 1 ? <span style={{ fontSize: '1.4rem' }}>🥇</span> :
                       rank === 2 ? <span style={{ fontSize: '1.4rem' }}>🥈</span> :
                       rank === 3 ? <span style={{ fontSize: '1.4rem' }}>🥉</span> :
                       <span style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 'bold' }}>{rank}</span>}
                    </div>

                    {/* Username column */}
                    <div style={{ flex: 1, paddingLeft: '15px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <span style={{ fontWeight: isCurrentUser ? 'bold' : 'normal', fontSize: '0.9rem', color: isCurrentUser ? 'var(--neon-cyan)' : '#fff' }}>
                        {player.username}
                      </span>
                    </div>

                    {/* Level column */}
                    <div style={{ flex: '0 0 80px', textAlign: 'right', fontWeight: 'bold', color: 'var(--neon-green)', fontSize: '0.95rem' }}>
                      {player.level}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 3. Stars Info Modal
export function StarsModal({ isOpen, onClose }: ModalProps) {
  const { t } = useLocalization();
  const { playClick } = useAudio();

  if (!isOpen) return null;

  return (
    <div id="stars-modal" className="overlay-screen active">
      <div className="stars-card glass-panel">
        <div className="modal-header">
          <h2>{t('stars_title')}</h2>
          <button 
            id="close-stars-btn" 
            className="icon-btn"
            onClick={() => { playClick(); onClose(); }}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="modal-body">
          <p className="modal-subtitle">{t('stars_intro')}</p>
          <div className="star-limits-list">
            <div className="limit-row">
              <span className="badge badge-easy">{t('difficulty_easy')}</span>
              <span className="limit-time">&lt; 20 sn</span>
            </div>
            <div className="limit-row">
              <span className="badge badge-normal">{t('difficulty_normal')}</span>
              <span className="limit-time">&lt; 45 sn</span>
            </div>
            <div className="limit-row">
              <span className="badge badge-hard">{t('difficulty_hard')}</span>
              <span className="limit-time">&lt; 90 sn</span>
            </div>
            <div className="limit-row">
              <span className="badge badge-impossible">{t('difficulty_impossible')}</span>
              <span className="limit-time">&lt; 180 sn</span>
            </div>
            <div className="limit-row">
              <span className="badge badge-suicide">{t('difficulty_suicide')}</span>
              <span className="limit-time">&lt; 300 sn</span>
            </div>
          </div>
          <div className="stars-footer-desc">
            {t('stars_footer')}
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. Shop Modal
interface ShopModalProps extends ModalProps {
  totalStars: number;
  activeThemeStyle: string;
  unlockedThemes: string[];
  onEquipTheme: (themeId: string) => void;
  onBuyTheme: (themeId: string, cost: number) => void;
}

export function ShopModal({
  isOpen,
  onClose,
  totalStars,
  activeThemeStyle,
  unlockedThemes,
  onEquipTheme,
  onBuyTheme,
}: ShopModalProps) {
  const { t, language } = useLocalization();
  const { playClick } = useAudio();

  if (!isOpen) return null;

  return (
    <div id="shop-modal" className="overlay-screen active">
      <div className="modal-content glass-panel">
        <h2 className="modal-title">
          <i className="fa-solid fa-shop"></i> <span>{t('shop_title')}</span>
        </h2>
        <p className="modal-subtitle">{t('shop_subtitle')}</p>
        
        <div className="shop-list">
          {SHOP_THEMES.map((theme) => {
            const isUnlocked = unlockedThemes.includes(theme.id);
            const isActive = activeThemeStyle === theme.id;
            const desc = language === 'tr' ? theme.descTr : theme.descEn;

            return (
              <div 
                key={theme.id} 
                className="shop-item glass-panel" 
                data-shop-theme={theme.id}
                style={{
                  padding: '14px 20px',
                  borderRadius: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div className="shop-item-info">
                  <h3 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-primary)' }}>{theme.name}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{desc}</p>
                </div>
                {isActive ? (
                  <button 
                    className="btn btn-secondary btn-shop" 
                    data-theme-btn={theme.id}
                    disabled
                    style={{ 
                      pointerEvents: 'none',
                      padding: '8px 16px',
                      fontSize: '0.85rem',
                      borderRadius: '10px',
                      minWidth: '95px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      opacity: 0.6
                    }}
                  >
                    {t('equipped')}
                  </button>
                ) : isUnlocked ? (
                  <button 
                    className="btn btn-secondary btn-shop" 
                    data-theme-btn={theme.id}
                    onClick={() => { playClick(); onEquipTheme(theme.id); }}
                    style={{
                      padding: '8px 16px',
                      fontSize: '0.85rem',
                      borderRadius: '10px',
                      minWidth: '95px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    {t('equip')}
                  </button>
                ) : (
                  <button 
                    className="btn btn-primary btn-shop" 
                    data-theme-btn={theme.id}
                    onClick={() => { playClick(); onBuyTheme(theme.id, theme.price); }}
                    style={{
                      padding: '8px 16px',
                      fontSize: '0.85rem',
                      borderRadius: '10px',
                      minWidth: '95px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                      gap: '4px'
                    }}
                  >
                    <i className="fa-solid fa-star"></i> <span>{theme.price}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
        
        <button 
          id="close-shop-btn" 
          className="btn btn-secondary btn-full" 
          style={{ marginTop: '15px' }}
          onClick={() => { playClick(); onClose(); }}
        >
          {t('close')}
        </button>
      </div>
    </div>
  );
}

// 5. Achievements Modal
interface AchievementsModalProps extends ModalProps {
  unlockedAchievements: Record<string, boolean>;
  language: 'tr' | 'en';
}

export function AchievementsModal({
  isOpen,
  onClose,
  unlockedAchievements,
  language,
}: AchievementsModalProps) {
  const { t } = useLocalization();
  const { playClick } = useAudio();

  if (!isOpen) return null;

  const totalAchievements = ACHIEVEMENTS_LIST.length;
  const unlockedCount = ACHIEVEMENTS_LIST.filter(a => unlockedAchievements[a.id] === true).length;
  const completionPercent = Math.round((unlockedCount / totalAchievements) * 100);

  const categories = [
    {
      key: 'GENERAL' as const,
      titleTr: 'GENEL VE İLERLEME',
      titleEn: 'GENERAL & PROGRESSION',
      icon: 'fa-solid fa-flag',
      color: '#00f2fe'
    },
    {
      key: 'EASY' as const,
      titleTr: 'KOLAY KADEMESİ',
      titleEn: 'EASY TIER',
      icon: 'fa-solid fa-face-smile',
      color: '#10b981'
    },
    {
      key: 'NORMAL' as const,
      titleTr: 'ORTA KADEMESİ',
      titleEn: 'NORMAL TIER',
      icon: 'fa-solid fa-scale-balanced',
      color: '#3b82f6'
    },
    {
      key: 'HARD' as const,
      titleTr: 'ZOR KADEMESİ',
      titleEn: 'HARD TIER',
      icon: 'fa-solid fa-shield',
      color: '#f59e0b'
    },
    {
      key: 'EXPERT' as const,
      titleTr: 'İMKANSIZ VE ÇILGIN KADEMELERİ',
      titleEn: 'IMPOSSIBLE & SUICIDE TIERS',
      icon: 'fa-solid fa-biohazard',
      color: '#ff007f'
    },
    {
      key: 'SPECIAL' as const,
      titleTr: 'EKONOMİ VE ÖZEL',
      titleEn: 'ECONOMY & SPECIAL',
      icon: 'fa-solid fa-gem',
      color: '#9b51e0'
    }
  ];

  return (
    <div id="achievements-modal" className="overlay-screen active">
      <div className="achievements-card glass-panel" style={{ maxWidth: '540px', width: '95%', maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}>
        <div className="modal-header">
          <h2><i className="fa-solid fa-trophy accent-text"></i> <span>{t('achievements_title')}</span></h2>
          <button 
            id="close-achievements-btn" 
            className="icon-btn"
            onClick={() => { playClick(); onClose(); }}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* 1. TAMAMLANMA İLERLEME BARI (Progress Bar & UI) */}
        <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', backgroundColor: 'rgba(7, 9, 19, 0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '0.85rem', fontWeight: 700 }}>
            <span style={{ color: '#f8fafc', letterSpacing: '0.5px' }}>
              {language === 'tr' 
                ? `Tamamlanan: ${unlockedCount} / ${totalAchievements} (%${completionPercent})` 
                : `Completed: ${unlockedCount} / ${totalAchievements} (${completionPercent}%)`}
            </span>
            <span style={{ color: completionPercent === 100 ? '#ffd700' : '#00f2fe', backgroundColor: 'rgba(0, 242, 254, 0.1)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem' }}>
              %{completionPercent}
            </span>
          </div>

          <div style={{ width: '100%', height: '10px', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '6px', overflow: 'hidden', position: 'relative', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)' }}>
            <div 
              style={{
                width: `${completionPercent}%`,
                height: '100%',
                background: completionPercent === 100
                  ? 'linear-gradient(90deg, #ffd700, #ff8c00)'
                  : completionPercent >= 50
                  ? 'linear-gradient(90deg, #00f2fe, #9b51e0)'
                  : 'linear-gradient(90deg, #00f2fe, #00c6ff)',
                borderRadius: '6px',
                transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: completionPercent === 100
                  ? '0 0 12px rgba(255, 215, 0, 0.8)'
                  : '0 0 10px rgba(0, 242, 254, 0.6)'
              }}
            />
          </div>
        </div>

        {/* 2. CATEGORIZED ACHIEVEMENTS LIST */}
        <div className="achievements-body" style={{ flex: 1, overflowY: 'auto', padding: '15px' }}>
          {categories.map((cat) => {
            const catAchievements = ACHIEVEMENTS_LIST.filter(a => a.category === cat.key);
            if (catAchievements.length === 0) return null;

            return (
              <div key={cat.key} style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', paddingBottom: '6px', borderBottom: `1px solid ${cat.color}33` }}>
                  <i className={cat.icon} style={{ color: cat.color, fontSize: '0.9rem' }}></i>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: cat.color, letterSpacing: '1px' }}>
                    {language === 'tr' ? cat.titleTr : cat.titleEn}
                  </span>
                </div>

                <div className="achievements-list">
                  {catAchievements.map((ach) => {
                    const isUnlocked = unlockedAchievements[ach.id] === true;
                    const title = language === 'tr' ? ach.titleTr : ach.titleEn;
                    const desc = language === 'tr' ? ach.descTr : ach.descEn;

                    const iconClass = isUnlocked ? `fa-solid ${ach.icon}` : 'fa-solid fa-lock';

                    return (
                      <div key={ach.id} className={`achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`}>
                        <div className="achievement-icon" style={{ borderColor: isUnlocked ? cat.color : undefined }}>
                          <i className={iconClass} style={{ color: isUnlocked ? cat.color : undefined }}></i>
                        </div>
                        <div className="achievement-info">
                          <h3>{title}</h3>
                          <p>{desc}</p>
                        </div>
                        <div className="achievement-status">
                          <span className="achievement-reward">{ach.reward}</span>
                          <span className={`achievement-badge ${isUnlocked ? 'badge-unlocked' : 'badge-locked'}`}>
                            {isUnlocked ? (language === 'tr' ? 'Açıldı' : 'Unlocked') : (language === 'tr' ? 'Kilitli' : 'Locked')}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 6. Game Over Modal
interface GameOverModalProps {
  isOpen: boolean;
  onRetry: () => void;
  onHome: () => void;
}

export function GameOverModal({
  isOpen,
  onRetry,
  onHome,
}: GameOverModalProps) {
  const { t } = useLocalization();
  const { playClick } = useAudio();

  if (!isOpen) return null;

  return (
    <div id="game-over-modal" className="overlay-screen active">
      <div 
        className="modal-card glass-panel" 
        style={{ 
          maxWidth: '440px', 
          width: '92%', 
          padding: '2.4rem 2rem', 
          textAlign: 'center', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          borderColor: 'rgba(255, 0, 127, 0.35)',
          boxShadow: '0 0 35px rgba(255, 0, 127, 0.25)' 
        }}
      >
        <div 
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 0, 127, 0.12)',
            border: '2px solid rgba(255, 0, 127, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.2rem',
            boxShadow: '0 0 25px rgba(255, 0, 127, 0.4)',
          }}
        >
          <i className="fa-solid fa-circle-exclamation" style={{ fontSize: '2.4rem', color: 'var(--neon-pink)' }}></i>
        </div>

        <h2 style={{ 
          fontSize: '1.5rem', 
          fontWeight: '800', 
          marginBottom: '0.8rem', 
          color: '#fff',
          textAlign: 'center',
          width: '100%',
          display: 'block'
        }}>
          {t('game_over_title')}
        </h2>

        <p style={{ 
          fontSize: '0.95rem', 
          lineHeight: '1.6', 
          color: 'var(--text-secondary)', 
          marginBottom: '1.8rem', 
          fontWeight: '500',
          textAlign: 'center',
          width: '100%',
          padding: '0 10px'
        }}>
          {t('game_over_desc')}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
          <button 
            id="btn-game-over-reset" 
            className="btn btn-primary btn-glow"
            onClick={() => { playClick(); onRetry(); }}
            style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
          >
            <i className="fa-solid fa-arrow-rotate-right"></i> <span>{t('retry')}</span>
          </button>

          <button 
            id="btn-game-over-home" 
            className="btn btn-secondary" 
            onClick={() => { playClick(); onHome(); }}
            style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
          >
            <i className="fa-solid fa-house"></i> <span>{t('home')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 7. Level Win Modal
interface LevelWinModalProps {
  isOpen: boolean;
  elapsedTime: number;
  bestTime: number;
  starsEarned: number;
  isDaily: boolean;
  onNextLevel: () => void;
}

export function LevelWinModal({
  isOpen,
  elapsedTime,
  bestTime,
  starsEarned,
  isDaily,
  onNextLevel,
}: LevelWinModalProps) {
  const { t } = useLocalization();
  const { playClick } = useAudio();

  if (!isOpen) return null;

  return (
    <div id="win-screen" className="overlay-screen active">
      <div className="win-card glass-panel text-center">
        <h2 className="win-title"><span>{t('completed')}</span></h2>
        <div className="win-stars">
          <i className={`fa-solid fa-star win-star ${starsEarned >= 1 ? 'active' : ''}`} id="win-star-1"></i>
          <i className={`fa-solid fa-star win-star ${starsEarned >= 2 ? 'active' : ''}`} id="win-star-2"></i>
          <i className={`fa-solid fa-star win-star ${starsEarned >= 3 ? 'active' : ''}`} id="win-star-3"></i>
        </div>
        <div className="win-stats">
          {isDaily ? (
            <p className="text-center font-extrabold text-sm text-yellow-400">{t('daily_win_description')}</p>
          ) : (
            <>
              <p><span>{t('time')}</span> <strong id="win-time">{elapsedTime}s</strong></p>
              <p><span>{t('best_time')}</span> <strong id="win-best-time">{bestTime}s</strong></p>
            </>
          )}
        </div>
        <button 
          id="next-level-btn" 
          className="btn btn-primary btn-glow"
          onClick={() => { playClick(); onNextLevel(); }}
        >
          <span>{isDaily ? t('daily_challenge_completed') : t('next')}</span>
          {!isDaily && <i className="fa-solid fa-arrow-right" style={{ marginLeft: '6px' }}></i>}
        </button>
      </div>
    </div>
  );
}

// 8. Profile / Authentication Modal
interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLoginGoogle: () => void;
  onLoginGuest: () => void;
  onLogout: () => void;
  isLoggingIn: boolean;
  username: string;
  onSaveUsername: (newUsername: string) => Promise<boolean>;
}

export function ProfileModal({
  isOpen,
  onClose,
  user,
  onLoginGoogle,
  onLoginGuest,
  onLogout,
  isLoggingIn,
  username,
  onSaveUsername,
}: ProfileModalProps) {
  const { t } = useLocalization();
  const { playClick, playSuccess, playError } = useAudio();
  
  const [isEditing, setIsEditing] = React.useState(false);
  const [editVal, setEditVal] = React.useState(username);
  const [isSaving, setIsSaving] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');

  React.useEffect(() => {
    setEditVal(username);
  }, [username]);

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [authMode, setAuthMode] = React.useState<'options' | 'email-login' | 'email-register' | 'email-link'>('options');
  const [authError, setAuthError] = React.useState('');
  const [authLoading, setAuthLoading] = React.useState(false);

  const handleGoogleAuth = async () => {
    setAuthError('');
    setAuthLoading(true);
    try {
      await onLoginGoogle();
    } catch (err: any) {
      console.error("Google Auth error:", err);
      try { playError(); } catch(e) {}
      let msg = err.message || 'Google ile giriş başarısız.';
      if (err.code === 'auth/unauthorized-domain') {
        msg = 'Bu tünel adresi Firebase Console\'da yetkilendirilmemiş. Lütfen E-posta veya Misafir seçeneğini kullanın.';
      } else if (err.code === 'auth/popup-closed-by-user') {
        msg = 'Giriş penceresi kapatıldı.';
      }
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGuestAuth = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      await onLoginGuest();
      onClose();
    } catch (err: any) {
      console.error("Guest Auth error:", err);
      try { playError(); } catch(e) {}
      setAuthError(err.message || 'Misafir girişi başarısız.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setAuthError('E-posta ve şifre giriniz.');
      try { playError(); } catch(err) {}
      return;
    }
    if (password.length < 6) {
      setAuthError('Şifre en az 6 karakter olmalıdır.');
      try { playError(); } catch(err) {}
      return;
    }

    setAuthLoading(true);
    setAuthError('');
    try {
      if (authMode === 'email-login') {
        await loginWithEmail(email, password);
        try { playSuccess(); } catch(err) {}
        onClose();
      } else if (authMode === 'email-register') {
        await registerWithEmail(email, password);
        try { playSuccess(); } catch(err) {}
        onClose();
      } else if (authMode === 'email-link') {
        await linkEmailAccount(email, password);
        try { playSuccess(); } catch(err) {}
        setAuthMode('options');
      }
    } catch (err: any) {
      console.error(err);
      try { playError(); } catch(errorNode) {}
      let msg = err.message || 'Bir hata oluştu.';
      if (err.code === 'auth/email-already-in-use') {
        msg = 'Bu e-posta adresi zaten kullanımda.';
      } else if (err.code === 'auth/invalid-email') {
        msg = 'Geçersiz e-posta adresi.';
      } else if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        msg = 'E-posta veya şifre hatalı.';
      } else if (err.code === 'auth/credential-already-in-use') {
        msg = 'Bu e-posta başka bir hesaba bağlı.';
      } else if (err.code === 'auth/operation-not-allowed') {
        msg = 'Firebase Console\'da E-posta/Şifre ile Giriş yöntemi aktif edilmemiş.';
      }
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  if (!isOpen) return null;

  const handleSave = async () => {
    const trimmed = editVal.trim();
    if (!trimmed || trimmed.length > 15) {
      setErrorMsg(t('username_error'));
      playError();
      return;
    }
    
    setIsSaving(true);
    setErrorMsg('');
    const success = await onSaveUsername(trimmed);
    setIsSaving(false);
    
    if (success) {
      setIsEditing(false);
      playSuccess();
    } else {
      setErrorMsg('Failed to update. Try again.');
      playError();
    }
  };

  return (
    <div id="profile-modal" className="overlay-screen active">
      <div className="modal-content glass-panel text-center" style={{ maxWidth: '400px' }}>
        <div className="modal-header">
          <h2><i className="fa-solid fa-user accent-text"></i> <span>{t('profile_title')}</span></h2>
          <button 
            className="icon-btn"
            onClick={() => { playClick(); onClose(); }}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        
        <div className="modal-body" style={{ marginTop: '15px' }}>
          {user ? (
            <div className="text-center">
              <div style={{ marginBottom: '15px' }}>
                <div style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 10px',
                  border: '2px solid var(--neon-cyan)',
                  fontSize: '2rem',
                  overflow: 'hidden'
                }}>
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="profile" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
                  ) : (
                    <i className="fa-solid fa-user"></i>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '10px' }}>
                  {isEditing ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%', maxWidth: '250px', margin: '0 auto' }}>
                      <div style={{ display: 'flex', gap: '5px' }}>
                        <input
                          type="text"
                          value={editVal}
                          onChange={(e) => setEditVal(e.target.value)}
                          disabled={isSaving}
                          className="glass-panel"
                          style={{
                            flex: 1,
                            padding: '0.4rem 0.8rem',
                            borderRadius: '8px',
                            fontSize: '0.9rem',
                            color: '#fff',
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                          }}
                          placeholder={t('username_label')}
                          maxLength={15}
                        />
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={handleSave}
                          disabled={isSaving}
                          style={{ padding: '0 0.8rem' }}
                        >
                          {isSaving ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-check"></i>}
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => { playClick(); setIsEditing(false); setErrorMsg(''); }}
                          disabled={isSaving}
                          style={{ padding: '0 0.8rem' }}
                        >
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                      </div>
                      {errorMsg ? <span style={{ fontSize: '0.75rem', color: 'var(--neon-red)' }}>{errorMsg}</span> : null}
                    </div>
                  ) : (
                    <>
                      <h3 style={{ fontWeight: 'bold', fontSize: '1.2rem', margin: 0 }}>
                        {username || (user.isAnonymous ? t('guest') : (user.displayName || t('profile')))}
                      </h3>
                      <button
                        className="icon-btn"
                        onClick={() => { playClick(); setIsEditing(true); setEditVal(username); }}
                        style={{ fontSize: '0.9rem', color: 'var(--neon-cyan)', padding: '2px 6px' }}
                      >
                        <i className="fa-solid fa-pen"></i>
                      </button>
                    </>
                  )}
                </div>
                {!user.isAnonymous && <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{user.email}</p>}
              </div>

              <div className="glass-panel" style={{ padding: '10px', fontSize: '0.9rem', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--neon-green)', borderColor: 'rgba(57, 255, 20, 0.2)', background: 'rgba(57, 255, 20, 0.05)' }}>
                <i className="fa-solid fa-cloud-arrow-up"></i>
                <span>{t('cloud_sync_active')}</span>
              </div>

              <button 
                className="btn btn-secondary btn-full"
                onClick={() => { playClick(); onLogout(); }}
                style={{ marginBottom: '15px' }}
              >
                <i className="fa-solid fa-right-from-bracket"></i> <span>{t('logout')}</span>
              </button>

              {user.isAnonymous && (
                <div style={{ marginTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '15px' }}>
                  {authMode === 'email-link' ? (
                    <form onSubmit={handleEmailAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 'bold', color: 'var(--neon-cyan)', marginBottom: '5px' }}>{t('save_guest_title')}</h4>
                      <input 
                        type="email" 
                        placeholder={t('email_label')} 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="glass-panel"
                        style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem', color: '#fff', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}
                        disabled={authLoading}
                      />
                      <input 
                        type="password" 
                        placeholder={t('password_hint')} 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="glass-panel"
                        style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem', color: '#fff', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}
                        disabled={authLoading}
                      />
                      {authError && <p style={{ fontSize: '0.75rem', color: 'var(--neon-pink)', margin: 0 }}>{authError}</p>}
                      <div style={{ display: 'flex', gap: '8px', marginTop: '5px' }}>
                        <button type="button" className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => setAuthMode('options')} disabled={authLoading}>{t('cancel')}</button>
                        <button type="submit" className="btn btn-primary btn-sm btn-glow" style={{ flex: 1 }} disabled={authLoading}>
                          {authLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : t('save')}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button 
                      className="btn btn-secondary btn-sm btn-glow" 
                      style={{ width: '100%', borderColor: 'var(--neon-purple)', color: '#fff', background: 'rgba(155, 81, 224, 0.15)' }}
                      onClick={() => { playClick(); setAuthMode('email-link'); setEmail(''); setPassword(''); setAuthError(''); }}
                    >
                      <i className="fa-solid fa-link"></i> <span>{t('recover_guest_account')}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center">
              <p className="modal-desc" style={{ marginBottom: '20px' }}>
                {t('auth_desc')}
              </p>

              {isLoggingIn || authLoading ? (
                <div style={{ padding: '20px' }}>
                  <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--neon-cyan)' }}></i>
                  <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>{t('syncing')}</p>
                </div>
              ) : authMode === 'options' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button 
                    className="btn btn-primary btn-glow btn-full"
                    onClick={() => { playClick(); handleGoogleAuth(); }}
                  >
                    <i className="fa-brands fa-google"></i> <span>{t('sign_in_google')}</span>
                  </button>
                  <button 
                    className="btn btn-secondary btn-full"
                    onClick={() => { playClick(); handleGuestAuth(); }}
                  >
                    <i className="fa-solid fa-user-secret"></i> <span>{t('guest_sign_in')}</span>
                  </button>
                  
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    <button 
                      className="btn btn-secondary btn-sm btn-full"
                      onClick={() => { playClick(); setAuthMode('email-login'); setEmail(''); setPassword(''); setAuthError(''); }}
                      style={{ flex: 1 }}
                    >
                      <i className="fa-solid fa-envelope"></i> {t('email_login_tab')}
                    </button>
                    <button 
                      className="btn btn-secondary btn-sm btn-full"
                      onClick={() => { playClick(); setAuthMode('email-register'); setEmail(''); setPassword(''); setAuthError(''); }}
                      style={{ flex: 1 }}
                    >
                      <i className="fa-solid fa-user-plus"></i> {t('sign_up')}
                    </button>
                  </div>

                  {authError && (
                    <div style={{ padding: '8px 12px', borderRadius: '8px', background: 'rgba(255, 0, 85, 0.15)', border: '1px solid var(--neon-pink)', color: '#fff', fontSize: '0.8rem', marginTop: '10px', textAlign: 'center' }}>
                      <i className="fa-solid fa-triangle-exclamation" style={{ marginRight: '6px', color: 'var(--neon-pink)' }}></i>
                      {authError}
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleEmailAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: '5px' }}>
                    {authMode === 'email-login' ? t('sign_in_email') : t('create_new_account')}
                  </h3>
                  
                  <input 
                    type="email" 
                    placeholder={t('email_label')} 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass-panel"
                    style={{ padding: '10px 14px', borderRadius: '10px', fontSize: '0.9rem', color: '#fff', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}
                    required
                  />
                  <input 
                    type="password" 
                    placeholder={t('password_hint')} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="glass-panel"
                    style={{ padding: '10px 14px', borderRadius: '10px', fontSize: '0.9rem', color: '#fff', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}
                    required
                  />
                  
                  {authError && <p style={{ fontSize: '0.8rem', color: 'var(--neon-pink)', margin: 0 }}>{authError}</p>}
                  
                  <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
                    <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setAuthMode('options')}>{t('back')}</button>
                    <button type="submit" className="btn btn-primary btn-glow" style={{ flex: 1 }}>
                      {authMode === 'email-login' ? t('sign_in') : t('sign_up')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 9. Daily Challenge Already Completed Warning Modal
interface DailyWarningModalProps extends ModalProps {
  onGoToLevelMode: () => void;
}

export function DailyWarningModal({ isOpen, onClose, onGoToLevelMode }: DailyWarningModalProps) {
  const { t } = useLocalization();
  const { playClick } = useAudio();

  if (!isOpen) return null;

  return (
    <div id="daily-warning-modal" className="overlay-screen active">
      <div className="modal-card glass-panel" style={{ padding: '2.2rem 1.8rem', maxWidth: '380px', width: '90%', textAlign: 'center' }}>
        <div className="modal-header" style={{ borderBottom: 'none', padding: 0, justifyContent: 'center', marginBottom: '1.2rem' }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            backgroundColor: 'rgba(155, 81, 224, 0.1)',
            border: '1px solid rgba(155, 81, 224, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(155, 81, 224, 0.25)',
          }}>
            <i className="fa-solid fa-brain" style={{ fontSize: '2.2rem', color: 'var(--neon-purple)' }}></i>
          </div>
        </div>

        <div className="modal-body" style={{ padding: 0 }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '0.8rem', color: '#fff' }}>
            {t('daily_warning_title')}
          </h2>
          
          <p style={{ 
            fontSize: '0.9rem', 
            color: 'var(--text-secondary)', 
            lineHeight: '1.6', 
            marginBottom: '1.8rem',
            fontWeight: '500'
          }}>
            🧠 {t('daily_warning_desc')}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button 
              className="btn btn-primary btn-glow"
              onClick={() => { playClick(); onGoToLevelMode(); }}
              style={{ width: '100%', padding: '12px' }}
            >
              <i className="fa-solid fa-gamepad"></i> <span>{t('back_to_levels')}</span>
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => { playClick(); onClose(); }}
              style={{ width: '100%', padding: '12px' }}
            >
              <span>{t('close')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 10. Danger Zone - Reset Progress Confirmation Modal
interface ResetConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmReset: () => void;
}

export function ResetConfirmModal({ isOpen, onClose, onConfirmReset }: ResetConfirmModalProps) {
  const { t } = useLocalization();
  const { playClick, playError } = useAudio();

  if (!isOpen) return null;

  return (
    <div id="reset-confirm-modal" className="overlay-screen active">
      <div className="modal-card glass-panel" style={{ padding: '2.2rem 1.8rem', maxWidth: '420px', width: '92%', textAlign: 'center', borderColor: 'rgba(255, 0, 85, 0.4)', boxShadow: '0 0 35px rgba(255, 0, 85, 0.25)' }}>
        <div className="modal-header" style={{ borderBottom: 'none', padding: 0, justifyContent: 'center', marginBottom: '1.2rem' }}>
          <div style={{
            width: '76px',
            height: '76px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 0, 85, 0.12)',
            border: '2px solid rgba(255, 0, 85, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 25px rgba(255, 0, 85, 0.4)',
          }}>
            <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '2.4rem', color: 'var(--neon-pink)' }}></i>
          </div>
        </div>

        <div className="modal-body" style={{ padding: 0 }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '0.8rem', color: '#fff' }}>
            {t('confirm_reset_title')}
          </h2>
          
          <p style={{ 
            fontSize: '0.9rem', 
            color: '#cbd5e1', 
            lineHeight: '1.6', 
            marginBottom: '1.8rem',
            fontWeight: '500'
          }}>
            {t('confirm_reset_desc')}
          </p>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              className="btn btn-secondary"
              onClick={() => { playClick(); onClose(); }}
              style={{ flex: 1, padding: '12px' }}
            >
              <span>{t('cancel')}</span>
            </button>
            <button 
              className="btn btn-danger btn-glow"
              onClick={() => { playError(); onConfirmReset(); }}
              style={{ flex: 1, padding: '12px', background: 'linear-gradient(135deg, #ff0055, #d90429)', border: 'none' }}
            >
              <i className="fa-solid fa-trash-can" style={{ marginRight: '6px' }}></i>
              <span>{t('confirm_reset_btn')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 11. Hint Ad Confirmation Modal
interface HintAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmWatchAd: () => void;
  cost: number;
  totalStars: number;
}

export function HintAdModal({
  isOpen,
  onClose,
  onConfirmWatchAd,
  cost,
  totalStars,
}: HintAdModalProps) {
  const { t, language } = useLocalization();
  const { playClick } = useAudio();

  if (!isOpen) return null;

  const isTr = language === 'tr';

  return (
    <div className="overlay-screen active" style={{ zIndex: 99999 }}>
      <div className="modal-card glass-panel" style={{ padding: '2rem 1.8rem', maxWidth: '380px', width: '90%', textAlign: 'center', borderColor: 'rgba(0, 242, 254, 0.4)', boxShadow: '0 0 35px rgba(0, 242, 254, 0.3)' }}>
        <div className="modal-header" style={{ borderBottom: 'none', padding: 0, justifyContent: 'center', marginBottom: '1.2rem' }}>
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '24px',
            backgroundColor: 'rgba(255, 215, 0, 0.12)',
            border: '2px solid rgba(255, 215, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.2rem',
            boxShadow: '0 0 25px rgba(255, 215, 0, 0.35)',
          }}>
            💡
          </div>
        </div>

        <div className="modal-body" style={{ padding: 0 }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '0.6rem', color: '#fff' }}>
            {isTr ? 'İpucu Al' : 'Get Hint'}
          </h2>
          
          <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: '1.5', marginBottom: '1.4rem' }}>
            {isTr
              ? 'Doğru hamleyi görmek için kısa bir reklam izlemek ister misiniz?'
              : 'Would you like to watch a short ad to reveal the next best move?'}
            <span style={{ display: 'block', marginTop: '8px', fontWeight: '700', color: '#ffd700', fontSize: '1rem' }}>
              {isTr ? `Bedel: ${cost} ⭐` : `Cost: ${cost} ⭐`}
            </span>
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button 
              className="btn btn-primary btn-glow"
              onClick={() => { playClick(); onConfirmWatchAd(); }}
              style={{ width: '100%', padding: '14px', fontSize: '1rem', fontWeight: '800', background: 'linear-gradient(135deg, #00f2fe, #9b51e0)', border: 'none' }}
            >
              <i className="fa-solid fa-circle-play" style={{ marginRight: '8px' }}></i>
              <span>{isTr ? '🎬 Reklamı İzle & İpucu Al' : '🎬 Watch Ad & Get Hint'}</span>
            </button>

            <button 
              className="btn btn-secondary"
              onClick={() => { playClick(); onClose(); }}
              style={{ width: '100%', padding: '12px', fontSize: '0.9rem' }}
            >
              <span>{isTr ? '❌ İptal / Vazgeç' : '❌ Cancel'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 12. Ad Playback Video Player Overlay
interface AdPlaybackOverlayProps {
  isOpen: boolean;
  onAdComplete: () => void;
}

export function AdPlaybackOverlay({ isOpen, onAdComplete }: AdPlaybackOverlayProps) {
  const [countdown, setCountdown] = React.useState(5);
  const { language } = useLocalization();
  const onAdCompleteRef = React.useRef(onAdComplete);

  React.useEffect(() => {
    onAdCompleteRef.current = onAdComplete;
  }, [onAdComplete]);

  React.useEffect(() => {
    if (!isOpen) {
      setCountdown(5);
      return;
    }

    setCountdown(5);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimeout(() => {
            if (onAdCompleteRef.current) {
              onAdCompleteRef.current();
            }
          }, 100);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const isTr = language === 'tr';

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 999999,
      backgroundColor: 'rgba(7, 9, 19, 0.98)',
      backdropFilter: 'blur(16px)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      textAlign: 'center',
      color: '#fff'
    }}>
      {/* Top Google AdMob Badge */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '6px 18px',
        borderRadius: '999px',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        fontSize: '0.8rem',
        fontWeight: '700',
        color: '#e2e8f0',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        zIndex: 10
      }}>
        <i className="fa-brands fa-google" style={{ color: '#4285F4' }}></i>
        <span>Google AdMob Test Rewarded Video Ad</span>
      </div>

      {/* Real HTML5 Video Player Box */}
      <div style={{
        width: '100%',
        maxWidth: '360px',
        height: '240px',
        borderRadius: '24px',
        backgroundColor: '#000',
        border: '2px solid rgba(0, 242, 254, 0.6)',
        boxShadow: '0 0 50px rgba(0, 242, 254, 0.35)',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: '20px'
      }}>
        <video
          autoPlay
          muted
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        />

        {/* Video Overlay Badge */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          padding: '4px 10px',
          borderRadius: '8px',
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          fontSize: '0.72rem',
          fontWeight: '700',
          color: '#ffd700',
          border: '1px solid rgba(255, 215, 0, 0.4)'
        }}>
          {isTr ? '📢 Ödüllü Sponsorlu Reklam' : '📢 Sponsored Rewarded Ad'}
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{
        width: '300px',
        height: '10px',
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
        borderRadius: '999px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        overflow: 'hidden',
        marginBottom: '18px'
      }}>
        <div style={{
          height: '100%',
          width: `${((5 - countdown) / 5) * 100}%`,
          background: 'linear-gradient(90deg, #00f2fe, #9b51e0)',
          transition: 'width 1s linear'
        }} />
      </div>

      {/* Countdown Badge */}
      <div style={{
        padding: '10px 24px',
        borderRadius: '999px',
        border: '1px solid rgba(0, 242, 254, 0.5)',
        backgroundColor: 'rgba(0, 242, 254, 0.12)',
        color: '#00f2fe',
        fontWeight: '800',
        fontSize: '1.05rem',
        boxShadow: '0 0 25px rgba(0, 242, 254, 0.3)'
      }}>
        {isTr ? `⏱️ Reklamın bitmesine ${countdown} saniye kaldı` : `⏱️ ${countdown} seconds remaining`}
      </div>
    </div>
  );
}
