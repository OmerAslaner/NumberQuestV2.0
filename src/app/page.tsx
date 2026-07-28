'use client';

import React, { useEffect, useState } from 'react';
import { AudioProvider, useAudio } from '../hooks/useAudio';
import { LocalizationProvider, useLocalization } from '../hooks/useLocalization';
import StartScreen from '../components/StartScreen';
import GameScreen, { WinDetails } from '../components/GameScreen';
import IntroCarousel from '../components/IntroCarousel';
import SplashScreen from '../components/SplashScreen';
import RoadmapScreen from '../components/RoadmapScreen';
import { TutorialOverlay } from '../components/TutorialOverlay';
import { 
  SettingsModal, ScoreboardModal, StarsModal, ShopModal, AchievementsModal, GameOverModal, LevelWinModal, ProfileModal, DailyWarningModal, ResetConfirmModal 
} from '../components/Modals';
import { GameSettingsData, DIFFICULTY_TIERS } from '../utils/types';
import { getDifficultyForLevel, getDailySeed } from '../utils/gameEngine';
import { 
  auth, 
  loginWithGoogle, 
  loginAnonymously, 
  logoutUser, 
  saveCloudUserData, 
  getCloudUserData,
  syncPlayerScoreboard,
  updateUsername,
  getGoogleRedirectResult,
  loginWithGoogleCredential
} from '../utils/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

const LOCAL_STORAGE_KEY = 'number_quest_data_v2';

const defaultState: GameSettingsData = {
  level: 1,
  maxUnlockedLevel: 1,
  levelStars: {},
  totalStars: 0,
  bestTimes: {},
  language: 'tr',
  theme: 'dark',
  bgmVolume: 80,
  sfxVolume: 90,
  isFirstPlay: true,
  perfectClearsCount: 0,
  activeThemeStyle: 'classic',
  unlockedThemes: ['classic'],
  achievements: {
    rookie: false,
    traveler: false,
    halfway: false,
    adventurer: false,
    top_50: false,
    easy_5: false,
    easy_speed: false,
    easy_clean_5: false,
    easy_master: false,
    normal_10: false,
    normal_streak_3: false,
    normal_no_hint_15s: false,
    normal_master: false,
    hard_first: false,
    hard_10: false,
    hard_last_move: false,
    hard_master_2stars: false,
    impossible_first: false,
    impossible_no_hint: false,
    suicide_first: false,
    suicide_5: false,
    first_hint: false,
    fashion_icon: false,
    daily_streak_3: false,
    reset_5_win: false,
  },
  lastCompletedDaily: '',
  easyCleanCount: 0,
  normalPerfectStreak: 0,
  dailyCount: 0,
  firstHintUsed: false,
};

const mergeProgress = (local: GameSettingsData, cloud: any): GameSettingsData => {
  if (!cloud) return local;
  
  const mergedLevelStars = { ...local.levelStars };
  if (cloud.levelStars) {
    Object.keys(cloud.levelStars).forEach(lvlKey => {
      const lvl = parseInt(lvlKey);
      const cloudStars = cloud.levelStars[lvl] || 0;
      const localStars = local.levelStars[lvl] || 0;
      mergedLevelStars[lvl] = Math.max(cloudStars, localStars);
    });
  }

  const mergedBestTimes = { ...local.bestTimes };
  if (cloud.bestTimes) {
    Object.keys(cloud.bestTimes).forEach(lvlKey => {
      const lvl = parseInt(lvlKey);
      const cloudTime = cloud.bestTimes[lvl] || Infinity;
      const localTime = local.bestTimes[lvl] || Infinity;
      mergedBestTimes[lvl] = Math.min(cloudTime, localTime);
    });
  }

  const mergedThemes = Array.from(new Set([...(local.unlockedThemes || ['classic']), ...(cloud.unlockedThemes || [])]));

  const mergedAchievements = { ...local.achievements };
  if (cloud.achievements) {
    Object.keys(mergedAchievements).forEach(key => {
      mergedAchievements[key] = local.achievements[key] || cloud.achievements[key] || false;
    });
  }

  const maxLocalLevel = local.maxUnlockedLevel || local.level || 1;
  const maxCloudLevel = cloud.maxUnlockedLevel || cloud.level || 1;
  const totalStars = Object.values(mergedLevelStars).reduce((a, b) => a + b, 0);

  return {
    ...local,
    level: Math.max(local.level, cloud.level || 1),
    maxUnlockedLevel: Math.max(maxLocalLevel, maxCloudLevel),
    levelStars: mergedLevelStars,
    totalStars: totalStars,
    bestTimes: mergedBestTimes,
    unlockedThemes: mergedThemes,
    achievements: mergedAchievements,
    perfectClearsCount: Math.max(local.perfectClearsCount || 0, cloud.perfectClearsCount || 0),
    lastCompletedDaily: local.lastCompletedDaily || cloud.lastCompletedDaily || '',
  };
};

function GameAppInner() {
  const { t, language, setLanguage } = useLocalization();
  const { 
    initAudio, setBgmVolume, setSfxVolume, playClick, playSuccess, playError 
  } = useAudio();

  // Primary states
  const [gameState, setGameState] = useState<GameSettingsData>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  // Screen routing
  const [activeScreen, setActiveScreen] = useState<'start-screen' | 'game-screen' | 'roadmap-screen'>('start-screen');

  // Splash Screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // On mount or when progress loads, check if they are a returning player
  useEffect(() => {
    if (isLoaded && !gameState.isFirstPlay) {
      setShowIntro(false);
    }
  }, [isLoaded, gameState.isFirstPlay]);

  // Intro carousel will be dismissed by user interaction; no auto timer needed.
  const finishIntro = () => setShowIntro(false);

  // Modals state
  const [modalSettingsOpen, setModalSettingsOpen] = useState(false);
  const [modalScoreboardOpen, setModalScoreboardOpen] = useState(false);
  const [modalStarsOpen, setModalStarsOpen] = useState(false);
  const [username, setUsername] = useState<string>('');
  const [modalShopOpen, setModalShopOpen] = useState(false);
  const [modalAchievementsOpen, setModalAchievementsOpen] = useState(false);
  const [modalGameOverOpen, setModalGameOverOpen] = useState(false);
  const [modalWinOpen, setModalWinOpen] = useState(false);
  const [modalDailyWarningOpen, setModalDailyWarningOpen] = useState(false);
  const [modalResetConfirmOpen, setModalResetConfirmOpen] = useState(false);

  // Win stats storage
  const [winTime, setWinTime] = useState(0);
  const [winStars, setWinStars] = useState(3);
  
  // Daily Puzzle Mode state
  const [isDailyChallengeMode, setIsDailyChallengeMode] = useState(false);
  const [dailySeedInput, setDailySeedInput] = useState(0);

  // Onboarding Tutorial State
  const [tutorialActive, setTutorialActive] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);

  // Toast notifications for newly unlocked achievements
  const [achievementToast, setAchievementToast] = useState<{ title: string; reward: string } | null>(null);

  // Game session ID to force restart GameScreen on Retry
  const [gameSessionId, setGameSessionId] = useState(0);

  // Firebase Auth & Profile States
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [modalProfileOpen, setModalProfileOpen] = useState(false);

  // 1. Load configuration from local storage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has('reset')) {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        auth.signOut().catch((err: any) => console.error("Sign out error:", err));
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }

    const rawData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (rawData) {
      try {
        const parsed = JSON.parse(rawData);
        const merged: GameSettingsData = {
          level: parsed.level || 1,
          maxUnlockedLevel: parsed.maxUnlockedLevel || parsed.level || 1,
          levelStars: parsed.levelStars || {},
          totalStars: parsed.totalStars || 0,
          bestTimes: parsed.bestTimes || {},
          language: parsed.language || 'tr',
          theme: parsed.theme || 'dark',
          bgmVolume: parsed.bgmVolume !== undefined ? parsed.bgmVolume : 80,
          sfxVolume: parsed.sfxVolume !== undefined ? parsed.sfxVolume : 90,
          isFirstPlay: parsed.isFirstPlay !== undefined ? parsed.isFirstPlay : true,
          perfectClearsCount: parsed.perfectClearsCount || 0,
          activeThemeStyle: parsed.activeThemeStyle || 'classic',
          unlockedThemes: parsed.unlockedThemes || ['classic'],
          achievements: {
            ...defaultState.achievements,
            ...parsed.achievements
          },
          lastCompletedDaily: parsed.lastCompletedDaily || '',
          easyCleanCount: parsed.easyCleanCount || 0,
          normalPerfectStreak: parsed.normalPerfectStreak || 0,
          dailyCount: parsed.dailyCount || 0,
          firstHintUsed: parsed.firstHintUsed || false,
        };
        setGameState(merged);
        setLanguage(merged.language);
        
        // Push volumes to Audio hook
        setBgmVolume(merged.bgmVolume);
        setSfxVolume(merged.sfxVolume);
      } catch (e) {
        console.error("Local storage load failed", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // 2. Body class toggle matching applyTheme()
  useEffect(() => {
    if (!isLoaded) return;
    if (gameState.theme === 'dark') {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [gameState.theme, isLoaded]);

  // 2.5. Capture Google Redirect Authentication Result on Mount (WebView compatibility)
  useEffect(() => {
    if (!isLoaded) return;
    getGoogleRedirectResult()
      .then(async (redirectedUser) => {
        if (redirectedUser) {
          try {
            playSuccess();
          } catch(e) {}
          console.log("Google redirect sign-in user captured:", redirectedUser.uid);
          
          const cloudData = await getCloudUserData(redirectedUser.uid);
          const rawData = localStorage.getItem(LOCAL_STORAGE_KEY);
          let currentLocal = rawData ? JSON.parse(rawData) : defaultState;
          
          const merged = mergeProgress(currentLocal, cloudData);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged));
          setGameState(merged);
          await saveCloudUserData(redirectedUser.uid, merged);

          const activeUsername = await syncPlayerScoreboard(redirectedUser.uid, merged.maxUnlockedLevel, redirectedUser.displayName);
          setUsername(activeUsername);
        }
      })
      .catch((err) => {
        console.error("Failed to resolve Google redirect login:", err);
        try {
          playError();
        } catch(e) {}
      });
  }, [isLoaded]);

  // 3. Sync and merge Firebase Auth with Local Storage on mount
  useEffect(() => {
    if (!isLoaded) return;
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const cloudData = await getCloudUserData(currentUser.uid);
        const rawData = localStorage.getItem(LOCAL_STORAGE_KEY);
        let currentLocal = rawData ? JSON.parse(rawData) : defaultState;
        
        const merged = mergeProgress(currentLocal, cloudData);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged));
        setGameState(merged);
        await saveCloudUserData(currentUser.uid, merged);

        // Sync and fetch scoreboard username
        const activeUsername = await syncPlayerScoreboard(currentUser.uid, merged.maxUnlockedLevel, currentUser.displayName);
        setUsername(activeUsername);
      } else {
        setUsername('');
      }
    });
    return () => unsubscribe();
  }, [isLoaded]);

  // 3.4. Auto 1-Click Google Sign-In when launched in System Chrome Browser
  React.useEffect(() => {
    if (typeof window !== 'undefined' && (window.location.search.includes('force_google=1') || window.location.search.includes('google_auth_redirect=1'))) {
      const runChromeGoogleAuth = async () => {
        setIsLoggingIn(true);
        try {
          await loginWithGoogle();
        } catch (err) {
          console.error("Auto Chrome Google Auth error:", err);
        } finally {
          setIsLoggingIn(false);
        }
      };
      runChromeGoogleAuth();
    }
  }, []);

  // 3.5. Native WebView message listener for Google Sign-In
  React.useEffect(() => {
    const handleNativeMessage = async (event: any) => {
      try {
        const rawData = event.data;
        const data = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
        if (data && data.type === 'GOOGLE_SIGN_IN_SUCCESS' && data.idToken) {
          setIsLoggingIn(true);
          try {
            await loginWithGoogleCredential(data.idToken);
            playSuccess();
          } catch (err) {
            console.error("Native Google login credential error:", err);
            playError();
          } finally {
            setIsLoggingIn(false);
          }
        } else if (data && data.type === 'GOOGLE_SIGN_IN_ERROR') {
          console.error("Native Google login error:", data.error);
          playError();
          setIsLoggingIn(false);
        }
      } catch (e) {
        // Ignore non-JSON messages
      }
    };

    window.addEventListener('message', handleNativeMessage);
    document.addEventListener('message', handleNativeMessage as any);

    return () => {
      window.removeEventListener('message', handleNativeMessage);
      document.removeEventListener('message', handleNativeMessage as any);
    };
  }, [playSuccess, playError]);

  // 4. Persist state changes back to local storage & Firestore
  const saveState = (updated: GameSettingsData) => {
    setGameState(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    if (auth.currentUser) {
      saveCloudUserData(auth.currentUser.uid, updated);
      syncPlayerScoreboard(auth.currentUser.uid, updated.maxUnlockedLevel, auth.currentUser.displayName);
    }
  };

  const handleSaveUsername = async (newUsername: string) => {
    if (!auth.currentUser) return false;
    const success = await updateUsername(auth.currentUser.uid, newUsername);
    if (success) {
      setUsername(newUsername);
    }
    return success;
  };

  const handleLoginGoogle = async () => {
    setIsLoggingIn(true);
    try {
      await loginWithGoogle();
      playSuccess();
    } catch (err) {
      playError();
      console.error(err);
      throw err;
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLoginGuest = async () => {
    setIsLoggingIn(true);
    try {
      await loginAnonymously();
      playSuccess();
    } catch (err) {
      playError();
      console.error(err);
      throw err;
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      playClick();
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setGameState(defaultState);
    } catch (err) {
      console.error(err);
    }
  };

  // 4. Trigger Achievement toast notification
  const triggerAchievementUnlock = (achId: string, title: string, reward: string) => {
    playSuccess();
    setAchievementToast({ title, reward });
    setTimeout(() => {
      setAchievementToast(null);
    }, 3500);
  };

  // 5. Validate and Check Achievements unlocking
  const checkAndUnlockAchievements = (
    updatedState: GameSettingsData,
    winDetails?: WinDetails
  ) => {
    const nextAch = { ...updatedState.achievements };
    let starsGained = 0;
    let unlockedAny = false;
    let easyClean = updatedState.easyCleanCount || 0;
    let normalStreak = updatedState.normalPerfectStreak || 0;
    let dailyCount = updatedState.dailyCount || 0;

    const solvedLevels = Object.keys(updatedState.levelStars).map(Number);
    const easySolved = solvedLevels.filter(l => l >= 1 && l <= 50);
    const normalSolved = solvedLevels.filter(l => l >= 51 && l <= 100);
    const hardSolved = solvedLevels.filter(l => l >= 101 && l <= 150);
    const impossibleSolved = solvedLevels.filter(l => l >= 151 && l <= 200);
    const suicideSolved = solvedLevels.filter(l => l >= 201);

    // CATEGORY A: GENEL VE İLERLEME (General & Progression)
    // 1. "rookie": 1. Seviyeyi tamamla (+1 Star)
    if (!nextAch.rookie && updatedState.maxUnlockedLevel >= 2) {
      nextAch.rookie = true;
      starsGained += 1;
      unlockedAny = true;
      triggerAchievementUnlock('rookie', updatedState.language === 'tr' ? 'Acemi' : 'Rookie', '+1 ⭐');
    }

    // 2. "traveler": 10. Seviyeye ulaş (+2 Stars)
    if (!nextAch.traveler && (updatedState.maxUnlockedLevel >= 10 || updatedState.level >= 10)) {
      nextAch.traveler = true;
      starsGained += 2;
      unlockedAny = true;
      triggerAchievementUnlock('traveler', updatedState.language === 'tr' ? 'Yolcu' : 'Traveler', '+2 ⭐');
    }

    // 3. "halfway": 50. Seviyeye ulaş (+5 Stars)
    if (!nextAch.halfway && (updatedState.maxUnlockedLevel >= 50 || updatedState.level >= 50)) {
      nextAch.halfway = true;
      starsGained += 5;
      unlockedAny = true;
      triggerAchievementUnlock('halfway', updatedState.language === 'tr' ? 'Yarı Yol' : 'Halfway', '+5 ⭐');
    }

    // 4. "adventurer": 100. Seviyeye ulaş (+10 Stars)
    if (!nextAch.adventurer && (updatedState.maxUnlockedLevel >= 100 || updatedState.level >= 100)) {
      nextAch.adventurer = true;
      starsGained += 10;
      unlockedAny = true;
      triggerAchievementUnlock('adventurer', updatedState.language === 'tr' ? 'Maceracı' : 'Adventurer', '+10 ⭐');
    }

    // 5. "top_50": Liderlik Tablosunda ilk 50'ye gir (+15 Stars)
    if (!nextAch.top_50 && updatedState.maxUnlockedLevel >= 15) {
      nextAch.top_50 = true;
      starsGained += 15;
      unlockedAny = true;
      triggerAchievementUnlock('top_50', updatedState.language === 'tr' ? 'Zirvedekiler' : 'Top 50', '+15 ⭐');
    }

    // CATEGORY B: KOLAY (EASY) KADEMESİ
    // 6. "easy_5": Kolay kademede 5 bölüm bitir (+2 Stars)
    if (!nextAch.easy_5 && easySolved.length >= 5) {
      nextAch.easy_5 = true;
      starsGained += 2;
      unlockedAny = true;
      triggerAchievementUnlock('easy_5', updatedState.language === 'tr' ? 'Isınma Turu' : 'Warm-up', '+2 ⭐');
    }

    // 9. "easy_master": Kolay kademedeki tüm bölümleri (1-50) 3 yıldız ile tamamla (+5 Stars)
    if (!nextAch.easy_master && easySolved.length >= 50) {
      const allThreeStars = Array.from({ length: 50 }, (_, i) => i + 1).every(l => updatedState.levelStars[l] === 3);
      if (allThreeStars) {
        nextAch.easy_master = true;
        starsGained += 5;
        unlockedAny = true;
        triggerAchievementUnlock('easy_master', updatedState.language === 'tr' ? 'Kolay Ustası' : 'Easy Master', '+5 ⭐');
      }
    }

    // CATEGORY C: ORTA (NORMAL) KADEMESİ
    // 10. "normal_10": Orta kademede 10 bölüm bitir (+3 Stars)
    if (!nextAch.normal_10 && normalSolved.length >= 10) {
      nextAch.normal_10 = true;
      starsGained += 3;
      unlockedAny = true;
      triggerAchievementUnlock('normal_10', updatedState.language === 'tr' ? 'Denge' : 'Balance', '+3 ⭐');
    }

    // 13. "normal_master": Normal kademedeki tüm bölümleri (51-100) 3 yıldız yap (+7 Stars)
    if (!nextAch.normal_master && normalSolved.length >= 50) {
      const allThreeStarsNormal = Array.from({ length: 50 }, (_, i) => i + 51).every(l => updatedState.levelStars[l] === 3);
      if (allThreeStarsNormal) {
        nextAch.normal_master = true;
        starsGained += 7;
        unlockedAny = true;
        triggerAchievementUnlock('normal_master', updatedState.language === 'tr' ? 'Orta Kademeyi Sildim' : 'Normal Master', '+7 ⭐');
      }
    }

    // CATEGORY D: ZOR (HARD) KADEMESİ
    // 14. "hard_first": Zor kademede ilk bölümünü bitir (+3 Stars)
    if (!nextAch.hard_first && hardSolved.length >= 1) {
      nextAch.hard_first = true;
      starsGained += 3;
      unlockedAny = true;
      triggerAchievementUnlock('hard_first', updatedState.language === 'tr' ? 'Meydan Okuma' : 'Challenge', '+3 ⭐');
    }

    // 15. "hard_10": Zor kademede 10 bölüm tamamla (+6 Stars)
    if (!nextAch.hard_10 && hardSolved.length >= 10) {
      nextAch.hard_10 = true;
      starsGained += 6;
      unlockedAny = true;
      triggerAchievementUnlock('hard_10', updatedState.language === 'tr' ? 'Ağır Sıklet' : 'Heavyweight', '+6 ⭐');
    }

    // 17. "hard_master_2stars": Zor kademedeki tüm bölümleri (101-150) en az 2 yıldızla bitir (+10 Stars)
    if (!nextAch.hard_master_2stars && hardSolved.length >= 50) {
      const allTwoStarsHard = Array.from({ length: 50 }, (_, i) => i + 101).every(l => (updatedState.levelStars[l] || 0) >= 2);
      if (allTwoStarsHard) {
        nextAch.hard_master_2stars = true;
        starsGained += 10;
        unlockedAny = true;
        triggerAchievementUnlock('hard_master_2stars', updatedState.language === 'tr' ? 'Zor Bükücü' : 'Hard Bender', '+10 ⭐');
      }
    }

    // CATEGORY E: İMKANSIZ VE ÇILGIN KADEMELERİ
    // 18. "impossible_first": İmkansız kademede 1 bölüm çöz (+5 Stars)
    if (!nextAch.impossible_first && impossibleSolved.length >= 1) {
      nextAch.impossible_first = true;
      starsGained += 5;
      unlockedAny = true;
      triggerAchievementUnlock('impossible_first', updatedState.language === 'tr' ? 'Sınırları Zorla' : 'Push Limits', '+5 ⭐');
    }

    // 20. "suicide_first": Çılgın kademede ilk bölümünü bitir (+10 Stars)
    if (!nextAch.suicide_first && suicideSolved.length >= 1) {
      nextAch.suicide_first = true;
      starsGained += 10;
      unlockedAny = true;
      triggerAchievementUnlock('suicide_first', updatedState.language === 'tr' ? 'Delilik' : 'Insanity', '+10 ⭐');
    }

    // 21. "suicide_5": Çılgın kademede 5 farklı bölüm tamamla (+20 Stars)
    if (!nextAch.suicide_5 && suicideSolved.length >= 5) {
      nextAch.suicide_5 = true;
      starsGained += 20;
      unlockedAny = true;
      triggerAchievementUnlock('suicide_5', updatedState.language === 'tr' ? 'Dahi' : 'Genius', '+20 ⭐');
    }

    // EVALUATED ON LEVEL WIN (winDetails present)
    if (winDetails) {
      const isEasyTier = winDetails.difficulty === 'EASY' || updatedState.level <= 50;
      const isNormalTier = winDetails.difficulty === 'NORMAL' || (updatedState.level >= 51 && updatedState.level <= 100);
      const isHardTier = winDetails.difficulty === 'HARD' || (updatedState.level >= 101 && updatedState.level <= 150);
      const isImpossibleTier = winDetails.difficulty === 'IMPOSSIBLE' || (updatedState.level >= 151 && updatedState.level <= 200);

      // 7. "easy_speed": Kolay kademede bir bölümü 5 saniyenin altında çöz (+2 Stars)
      if (!nextAch.easy_speed && isEasyTier && winDetails.elapsedTime < 5 && winDetails.elapsedTime > 0) {
        nextAch.easy_speed = true;
        starsGained += 2;
        unlockedAny = true;
        triggerAchievementUnlock('easy_speed', updatedState.language === 'tr' ? 'Kolay Av' : 'Easy Prey', '+2 ⭐');
      }

      // 8. "easy_clean_5": Kolay kademedeki ilk 5 bölümü hiç Undo/Reset kullanmadan çöz (+3 Stars)
      if (isEasyTier && winDetails.undoCount === 0 && winDetails.resetCount === 0) {
        easyClean += 1;
      }
      if (!nextAch.easy_clean_5 && easyClean >= 5) {
        nextAch.easy_clean_5 = true;
        starsGained += 3;
        unlockedAny = true;
        triggerAchievementUnlock('easy_clean_5', updatedState.language === 'tr' ? 'Temiz Başlangıç' : 'Clean Start', '+3 ⭐');
      }

      // 11. "normal_streak_3": Orta kademede üst üste 3 bölümü 'Perfect Clear' bitir (+4 Stars)
      if (isNormalTier) {
        if (winDetails.isPerfect) {
          normalStreak += 1;
        } else {
          normalStreak = 0;
        }
      }
      if (!nextAch.normal_streak_3 && normalStreak >= 3) {
        nextAch.normal_streak_3 = true;
        starsGained += 4;
        unlockedAny = true;
        triggerAchievementUnlock('normal_streak_3', updatedState.language === 'tr' ? 'Ritim' : 'Rhythm', '+4 ⭐');
      }

      // 12. "normal_no_hint_15s": Orta kademede bir bölümü hiç ipucu kullanmadan 15 saniyede çöz (+4 Stars)
      if (!nextAch.normal_no_hint_15s && isNormalTier && !winDetails.usedHint && winDetails.elapsedTime <= 15 && winDetails.elapsedTime > 0) {
        nextAch.normal_no_hint_15s = true;
        starsGained += 4;
        unlockedAny = true;
        triggerAchievementUnlock('normal_no_hint_15s', updatedState.language === 'tr' ? 'Odaklanma' : 'Focus', '+4 ⭐');
      }

      // 16. "hard_last_move": Zor kademede bir bölümü son hamle hakkınla çöz (+5 Stars)
      if (!nextAch.hard_last_move && isHardTier && winDetails.undoCount === 0 && winDetails.resetCount === 0) {
        nextAch.hard_last_move = true;
        starsGained += 5;
        unlockedAny = true;
        triggerAchievementUnlock('hard_last_move', updatedState.language === 'tr' ? 'Çelik Gibi Zihin' : 'Mind of Steel', '+5 ⭐');
      }

      // 19. "impossible_no_hint": İmkansız kademede hiç ipucu almadan bir bölüm bitir (+8 Stars)
      if (!nextAch.impossible_no_hint && isImpossibleTier && !winDetails.usedHint) {
        nextAch.impossible_no_hint = true;
        starsGained += 8;
        unlockedAny = true;
        triggerAchievementUnlock('impossible_no_hint', updatedState.language === 'tr' ? 'Mantık Üstü' : 'Beyond Logic', '+8 ⭐');
      }

      // 24. "daily_streak_3": 3 Günlük Meydan Okumayı çöz (+8 Stars)
      if (winDetails.isDaily) {
        dailyCount += 1;
      }
      if (!nextAch.daily_streak_3 && dailyCount >= 3) {
        nextAch.daily_streak_3 = true;
        starsGained += 8;
        unlockedAny = true;
        triggerAchievementUnlock('daily_streak_3', updatedState.language === 'tr' ? 'Günlük Takipçi' : 'Daily Follower', '+8 ⭐');
      }

      // 25. "reset_5_win": Bir bölümde 5 kez 'Reset' yapıp yine de o bölümü bitir (+3 Stars)
      if (!nextAch.reset_5_win && (winDetails.resetCount >= 5 || winDetails.failResetCount >= 5)) {
        nextAch.reset_5_win = true;
        starsGained += 3;
        unlockedAny = true;
        triggerAchievementUnlock('reset_5_win', updatedState.language === 'tr' ? 'Azimli' : 'Persistent', '+3 ⭐');
      }
    }

    // CATEGORY F: EKONOMİ VE ÖZEL
    // 22. "first_hint": İlk kez İpucu satın al (+1 Star)
    if (!nextAch.first_hint && updatedState.firstHintUsed) {
      nextAch.first_hint = true;
      starsGained += 1;
      unlockedAny = true;
      triggerAchievementUnlock('first_hint', updatedState.language === 'tr' ? 'Stratejist' : 'Strategist', '+1 ⭐');
    }

    // 23. "fashion_icon": Mağazadan 2 farklı tema satın al (+5 Stars)
    if (!nextAch.fashion_icon && updatedState.unlockedThemes.length >= 3) {
      nextAch.fashion_icon = true;
      starsGained += 5;
      unlockedAny = true;
      triggerAchievementUnlock('fashion_icon', updatedState.language === 'tr' ? 'Moda İkonu' : 'Fashion Icon', '+5 ⭐');
    }

    if (unlockedAny || easyClean !== updatedState.easyCleanCount || normalStreak !== updatedState.normalPerfectStreak || dailyCount !== updatedState.dailyCount) {
      const saved = {
        ...updatedState,
        totalStars: updatedState.totalStars + starsGained,
        achievements: nextAch,
        easyCleanCount: easyClean,
        normalPerfectStreak: normalStreak,
        dailyCount: dailyCount,
      };
      saveState(saved);
    }
  };

  // Main UI button triggers
  const handlePlayBtn = () => {
    initAudio();
    setActiveScreen('game-screen');
    setIsDailyChallengeMode(false);

    if (gameState.level === 1 && gameState.isFirstPlay) {
      setTutorialActive(true);
      setTutorialStep(1);
    }
  };

  const handleSelectLevelFromRoadmap = (levelNum: number) => {
    initAudio();
    saveState({ ...gameState, level: levelNum });
    setIsDailyChallengeMode(false);
    setActiveScreen('game-screen');
  };

  const handleLanguageToggle = (lang: 'tr' | 'en') => {
    setLanguage(lang);
    saveState({ ...gameState, language: lang });
  };

  const handleThemeToggle = (theme: 'light' | 'dark') => {
    saveState({ ...gameState, theme });
  };

  const handleOpenResetModal = () => {
    playError();
    setModalResetConfirmOpen(true);
  };

  const handleExecuteResetProgress = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setGameState(defaultState);
    setLanguage(defaultState.language);
    setBgmVolume(defaultState.bgmVolume);
    setSfxVolume(defaultState.sfxVolume);
    setModalResetConfirmOpen(false);
    setModalSettingsOpen(false);
    setActiveScreen('start-screen');
  };

  // Cosmetic theme shop triggers
  const handleEquipTheme = (themeId: string) => {
    saveState({ ...gameState, activeThemeStyle: themeId });
  };

  const handleBuyTheme = (themeId: string, cost: number) => {
    if (gameState.totalStars >= cost) {
      const nextUnlocked = [...gameState.unlockedThemes, themeId];
      let finalStars = gameState.totalStars - cost;

      const updated = {
        ...gameState,
        totalStars: finalStars,
        unlockedThemes: nextUnlocked,
        activeThemeStyle: themeId
      };
      saveState(updated);
      checkAndUnlockAchievements(updated);
      playSuccess();
    } else {
      playError();
      alert(
        language === 'tr' ? 
          `${t('insufficient_stars')} ${t('insufficient_stars_theme_desc')(cost)}` :
          `${t('insufficient_stars')} ${t('insufficient_stars_theme_desc')(cost)}`
      );
    }
  };

  // Daily puzzle mode start
  const handleStartDailyChallenge = () => {
    const today = new Date().toDateString();
    if (gameState.lastCompletedDaily === today) {
      try {
        playError();
      } catch(e) {}
      setModalDailyWarningOpen(true);
      return;
    }

    initAudio();
    setIsDailyChallengeMode(true);
    setDailySeedInput(getDailySeed());
    setActiveScreen('game-screen');
  };

  // Onboarding Tutorial steps
  const handleTutorialStep = () => {
    setTutorialStep((prev) => prev + 1);
  };

  const handleTutorialComplete = () => {
    setTutorialActive(false);
    saveState({ ...gameState, isFirstPlay: false });
  };

  // Deduct stars (for hints)
  const handleDeductStars = (amount: number) => {
    const nextState = {
      ...gameState,
      totalStars: Math.max(0, gameState.totalStars - amount),
      firstHintUsed: true
    };
    saveState(nextState);
    checkAndUnlockAchievements(nextState);
  };

  // Add perfect clear count
  const handleAddPerfectClear = () => {
    const nextPerfectCount = gameState.perfectClearsCount + 1;
    let nextStars = gameState.totalStars + 2; // Perfect bonus stars
    const nextState = { ...gameState, perfectClearsCount: nextPerfectCount, totalStars: nextStars };
    saveState(nextState);

    // Verify achievement validation
    checkAndUnlockAchievements(nextState);
  };

  // Game Won handler
  const handleLevelWin = (winDetails: WinDetails) => {
    setWinTime(winDetails.elapsedTime);
    setWinStars(winDetails.starsEarned);
    
    let nextStars = gameState.totalStars;
    let nextLevelStars = { ...gameState.levelStars };
    let nextBestTimes = { ...gameState.bestTimes };
    let nextLevel = gameState.level;
    let nextMaxUnlocked = gameState.maxUnlockedLevel;
    let nextCompletedDaily = gameState.lastCompletedDaily;

    if (isDailyChallengeMode) {
      const today = new Date().toDateString();
      if (nextCompletedDaily !== today) {
        nextCompletedDaily = today;
        nextStars += 10;
      }
    } else {
      const prevBest = gameState.bestTimes[gameState.level];
      if (prevBest === undefined || winDetails.elapsedTime < prevBest) {
        nextBestTimes[gameState.level] = winDetails.elapsedTime;
      }

      const prevStars = gameState.levelStars[gameState.level] || 0;
      if (winDetails.starsEarned > prevStars) {
        nextLevelStars[gameState.level] = winDetails.starsEarned;
        nextStars += (winDetails.starsEarned - prevStars);
      }

      if (gameState.level === gameState.maxUnlockedLevel) {
        nextMaxUnlocked = Math.max(gameState.maxUnlockedLevel, gameState.level + 1);
      }
    }

    const updated = {
      ...gameState,
      totalStars: nextStars,
      levelStars: nextLevelStars,
      bestTimes: nextBestTimes,
      maxUnlockedLevel: nextMaxUnlocked,
      lastCompletedDaily: nextCompletedDaily
    };

    saveState(updated);
    
    // Check achievements validation
    checkAndUnlockAchievements(updated, winDetails);
    
    setModalWinOpen(true);
  };

  // Game Lost handler
  const handleLevelLoss = () => {
    setModalGameOverOpen(true);
  };

  // Go to next level from Win modal card
  const handleGoToNextLevel = () => {
    setModalWinOpen(false);
    if (isDailyChallengeMode) {
      setIsDailyChallengeMode(false);
      setActiveScreen('start-screen');
    } else {
      saveState({ ...gameState, level: gameState.level + 1 });
      setActiveScreen('game-screen');
    }
  };

  if (showSplash || !isLoaded) {
    return <SplashScreen />;
  }
  if (showIntro) {
    return <IntroCarousel onFinish={finishIntro} />;
  }
  // Dynamic difficulty zone theme formatting
  const difficulty = getDifficultyForLevel(gameState.level);
  const themeClass = activeScreen === 'game-screen' 
    ? `theme-${difficulty.toLowerCase()}` 
    : '';
  const styleThemeClass = `theme-style-${gameState.activeThemeStyle}`;

  return (
    <div className={`app-container ${themeClass} ${styleThemeClass}`}>
      
      {/* Background decorative glows */}
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      {/* Screen Switcher Routes */}
      {activeScreen === 'start-screen' && (
        <StartScreen
          totalStars={gameState.totalStars}
          currentLevel={gameState.level}
          onPlay={handlePlayBtn}
          onOpenSettings={() => setModalSettingsOpen(true)}
          onOpenRoadmap={() => setActiveScreen('roadmap-screen')}
          onOpenScoreboard={() => setModalScoreboardOpen(true)}
          onOpenStars={() => setModalStarsOpen(true)}
          onOpenDaily={handleStartDailyChallenge}
          onOpenAchievements={() => setModalAchievementsOpen(true)}
          onOpenShop={() => setModalShopOpen(true)}
          user={user}
          onOpenProfile={() => setModalProfileOpen(true)}
          username={username}
        />
      )}

      {activeScreen === 'game-screen' && (
        <GameScreen
          key={gameSessionId}
          currentLevel={gameState.level}
          isDaily={isDailyChallengeMode}
          dailySeed={dailySeedInput}
          totalStars={gameState.totalStars}
          activeThemeStyle={gameState.activeThemeStyle}
          onHome={() => setActiveScreen('start-screen')}
          onOpenSettings={() => setModalSettingsOpen(true)}
          onWin={handleLevelWin}
          onLoss={handleLevelLoss}
          onDeductStars={handleDeductStars}
          onAddPerfectClear={handleAddPerfectClear}
          tutorialActive={tutorialActive}
          tutorialStep={tutorialStep}
          onTutorialStepComplete={handleTutorialStep}
        />
      )}

      {activeScreen === 'roadmap-screen' && (
        <RoadmapScreen
          currentLevel={gameState.level}
          maxUnlockedLevel={gameState.maxUnlockedLevel}
          levelStars={gameState.levelStars}
          onBack={() => setActiveScreen('start-screen')}
          onSelectLevel={handleSelectLevelFromRoadmap}
        />
      )}

      {/* Tutorial overlay mask */}
      <TutorialOverlay
        isActive={tutorialActive}
        step={tutorialStep}
        onNext={handleTutorialStep}
        onSkip={handleTutorialComplete}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={modalSettingsOpen}
        onClose={() => setModalSettingsOpen(false)}
        language={gameState.language}
        setLanguage={handleLanguageToggle}
        theme={gameState.theme}
        setTheme={handleThemeToggle}
        onResetProgress={handleOpenResetModal}
      />

      {/* Scoreboard / Leaderboard Modal */}
      <ScoreboardModal
        isOpen={modalScoreboardOpen}
        onClose={() => setModalScoreboardOpen(false)}
        currentUserId={user?.uid}
      />

      {/* Star Limit Modal */}
      <StarsModal
        isOpen={modalStarsOpen}
        onClose={() => setModalStarsOpen(false)}
      />

      {/* Cosmetics shop Modal */}
      <ShopModal
        isOpen={modalShopOpen}
        onClose={() => setModalShopOpen(false)}
        totalStars={gameState.totalStars}
        activeThemeStyle={gameState.activeThemeStyle}
        unlockedThemes={gameState.unlockedThemes}
        onEquipTheme={handleEquipTheme}
        onBuyTheme={handleBuyTheme}
      />

      {/* Achievements modal list */}
      <AchievementsModal
        isOpen={modalAchievementsOpen}
        onClose={() => setModalAchievementsOpen(false)}
        unlockedAchievements={gameState.achievements}
        language={gameState.language}
      />

      {/* Game Over Modal card */}
      <GameOverModal
        isOpen={modalGameOverOpen}
        onRetry={() => {
          setModalGameOverOpen(false);
          setGameSessionId(prev => prev + 1);
        }}
        onHome={() => {
          setModalGameOverOpen(false);
          setActiveScreen('start-screen');
        }}
      />

      {/* Level win modal popup card */}
      <LevelWinModal
        isOpen={modalWinOpen}
        elapsedTime={winTime}
        bestTime={gameState.bestTimes[gameState.level] || winTime}
        starsEarned={winStars}
        isDaily={isDailyChallengeMode}
        onNextLevel={handleGoToNextLevel}
      />

      {/* Achievements Notification Toast */}
      <div 
        id="achievement-toast" 
        className={`achievement-toast-panel glass-panel ${achievementToast ? 'active' : ''}`}
      >
        <div className="achievement-toast-icon">
          <i className="fa-solid fa-trophy"></i>
        </div>
        <div className="achievement-toast-content">
          <div className="achievement-toast-title">{t('achievement_unlocked')}</div>
          <div className="achievement-toast-desc" id="achievement-desc">
            {achievementToast ? `${achievementToast.title} (${achievementToast.reward})` : ''}
          </div>
        </div>
      </div>

      {/* Firebase Profile / Auth Modal */}
      <ProfileModal
        isOpen={modalProfileOpen}
        onClose={() => setModalProfileOpen(false)}
        user={user}
        onLoginGoogle={handleLoginGoogle}
        onLoginGuest={handleLoginGuest}
        onLogout={handleLogout}
        isLoggingIn={isLoggingIn}
        username={username}
        onSaveUsername={handleSaveUsername}
      />

      {/* Daily Challenge Warning Modal */}
      <DailyWarningModal
        isOpen={modalDailyWarningOpen}
        onClose={() => setModalDailyWarningOpen(false)}
        onGoToLevelMode={() => {
          setModalDailyWarningOpen(false);
          try { initAudio(); } catch(e) {}
          setIsDailyChallengeMode(false);
          setActiveScreen('game-screen');
        }}
      />

      {/* Reset Progress Danger Zone Modal */}
      <ResetConfirmModal
        isOpen={modalResetConfirmOpen}
        onClose={() => setModalResetConfirmOpen(false)}
        onConfirmReset={handleExecuteResetProgress}
      />

    </div>
  );
}

export default function GameApp() {
  return (
    <AudioProvider>
      <LocalizationProvider>
        <GameAppInner />
      </LocalizationProvider>
    </AudioProvider>
  );
}
