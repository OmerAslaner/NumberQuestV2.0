'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

interface AudioContextProps {
  bgmVolume: number;
  sfxVolume: number;
  isPlayingBgm: boolean;
  initAudio: () => void;
  setBgmVolume: (val: number) => void;
  setSfxVolume: (val: number) => void;
  playClick: () => void;
  playError: () => void;
  playSuccess: () => void;
  startBgm: () => void;
  stopBgm: () => void;
}

const AudioContext = createContext<AudioContextProps | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [bgmVolume, setBgmVolumeState] = useState(80);
  const [sfxVolume, setSfxVolumeState] = useState(90);
  const [isPlayingBgm, setIsPlayingBgm] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgmVolumeNodeRef = useRef<GainNode | null>(null);
  const sfxVolumeNodeRef = useRef<GainNode | null>(null);
  const bgmOscsRef = useRef<OscillatorNode[]>([]);
  const currentBgmTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const initAudio = () => {
    if (audioCtxRef.current) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const bgmVolumeNode = ctx.createGain();
    const sfxVolumeNode = ctx.createGain();

    bgmVolumeNode.gain.value = bgmVolume / 100;
    sfxVolumeNode.gain.value = sfxVolume / 100;

    bgmVolumeNode.connect(ctx.destination);
    sfxVolumeNode.connect(ctx.destination);

    bgmVolumeNodeRef.current = bgmVolumeNode;
    sfxVolumeNodeRef.current = sfxVolumeNode;

    // Start background music automatically if volume > 0
    if (bgmVolume > 0 && !isPlayingBgm) {
      startBgm();
    }
  };

  const setBgmVolume = (val: number) => {
    setBgmVolumeState(val);
    if (bgmVolumeNodeRef.current) {
      bgmVolumeNodeRef.current.gain.value = val / 100;
    }
    if (val > 0 && !isPlayingBgm) {
      startBgm();
    } else if (val === 0) {
      stopBgm();
    }
  };

  const setSfxVolume = (val: number) => {
    setSfxVolumeState(val);
    if (sfxVolumeNodeRef.current) {
      sfxVolumeNodeRef.current.gain.value = val / 100;
    }
  };

  const playClick = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || sfxVolume <= 0) return;
    ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    if (sfxVolumeNodeRef.current) {
      gain.connect(sfxVolumeNodeRef.current);
    }

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.08);

    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  };

  const playError = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || sfxVolume <= 0) return;
    ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    if (sfxVolumeNodeRef.current) {
      gain.connect(sfxVolumeNodeRef.current);
    }

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.25);

    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  };

  const playSuccess = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || sfxVolume <= 0) return;
    ctx.resume();

    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5

    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      if (sfxVolumeNodeRef.current) {
        gain.connect(sfxVolumeNodeRef.current);
      }

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);

      gain.gain.setValueAtTime(0, now + index * 0.08);
      gain.gain.linearRampToValueAtTime(0.15, now + index * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.2);

      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + 0.22);
    });
  };

  const startBgm = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || bgmVolume <= 0 || isPlayingBgm) return;
    setIsPlayingBgm(true);

    const chords = [
      [130.81, 164.81, 196.00], // C3, E3, G3
      [110.07, 130.81, 164.81], // A2, C3, E3
      [87.31, 130.81, 174.61],  // F2, C3, F3
      [98.00, 146.83, 196.00]   // G2, D3, G3
    ];

    let currentChord = 0;

    const playNext = () => {
      const activeCtx = audioCtxRef.current;
      if (!activeCtx || bgmVolume <= 0) return;

      const now = activeCtx.currentTime;
      const freqs = chords[currentChord];

      // Stop previous oscs
      bgmOscsRef.current.forEach(osc => {
        try { osc.stop(); } catch (e) {}
      });

      bgmOscsRef.current = freqs.map(freq => {
        const osc = activeCtx.createOscillator();
        const gain = activeCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        // LFO detune
        osc.frequency.linearRampToValueAtTime(freq + (Math.random() * 2 - 1), now + 4);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 1.5);
        gain.gain.linearRampToValueAtTime(0, now + 4);

        osc.connect(gain);
        if (bgmVolumeNodeRef.current) {
          gain.connect(bgmVolumeNodeRef.current);
        }

        osc.start(now);
        osc.stop(now + 4);
        return osc;
      });

      currentChord = (currentChord + 1) % chords.length;
      currentBgmTimeoutRef.current = setTimeout(playNext, 3800);
    };

    playNext();
  };

  const stopBgm = () => {
    setIsPlayingBgm(false);
    if (currentBgmTimeoutRef.current) {
      clearTimeout(currentBgmTimeoutRef.current);
      currentBgmTimeoutRef.current = null;
    }
    bgmOscsRef.current.forEach(osc => {
      try { osc.stop(); } catch (e) {}
    });
    bgmOscsRef.current = [];
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      if (document.hidden || document.visibilityState === 'hidden') {
        if (ctx.state === 'running') {
          ctx.suspend().catch(() => {});
        }
      } else if (document.visibilityState === 'visible') {
        if (ctx.state === 'suspended' && isPlayingBgm) {
          ctx.resume().catch(() => {});
        }
      }
    };

    const handleWindowBlur = () => {
      const ctx = audioCtxRef.current;
      if (ctx && ctx.state === 'running') {
        ctx.suspend().catch(() => {});
      }
    };

    const handleWindowFocus = () => {
      const ctx = audioCtxRef.current;
      if (ctx && ctx.state === 'suspended' && isPlayingBgm) {
        ctx.resume().catch(() => {});
      }
    };

    // Global hooks for native WebView AppState events
    (window as any).__pauseAudio = () => {
      const ctx = audioCtxRef.current;
      if (ctx && ctx.state === 'running') {
        ctx.suspend().catch(() => {});
      }
    };

    (window as any).__resumeAudio = () => {
      const ctx = audioCtxRef.current;
      if (ctx && ctx.state === 'suspended' && isPlayingBgm) {
        ctx.resume().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('pagehide', handleVisibilityChange);

    return () => {
      delete (window as any).__pauseAudio;
      delete (window as any).__resumeAudio;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('pagehide', handleVisibilityChange);
    };
  }, [isPlayingBgm]);

  useEffect(() => {
    return () => {
      if (currentBgmTimeoutRef.current) {
        clearTimeout(currentBgmTimeoutRef.current);
      }
      bgmOscsRef.current.forEach(osc => {
        try { osc.stop(); } catch (e) {}
      });
    };
  }, []);

  return (
    <AudioContext.Provider
      value={{
        bgmVolume,
        sfxVolume,
        isPlayingBgm,
        initAudio,
        setBgmVolume,
        setSfxVolume,
        playClick,
        playError,
        playSuccess,
        startBgm,
        stopBgm,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
