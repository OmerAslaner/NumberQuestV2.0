/* ==========================================================================
   NUMBER QUEST v2.0 - GAME CORE & ENGINE
   ========================================================================== */

// ==========================================================================
// LOCALIZATION DATA
// ==========================================================================
const translations = {
    tr: {
        subtitle: "Mobil Matematik Bulmaca Oyunu",
        play: "Başla",
        settings: "Ayarlar",
        level: "Seviye",
        target: "HEDEF",
        current: "MEVCUT",
        completed: "SEVİYE TAMAMLANDI!",
        time: "Süre:",
        best_time: "En İyi:",
        next: "Sıradaki Bölüm",
        settings_title: "Gelişmiş Ayarlar",
        setting_language: "Dil Seçimi",
        setting_theme: "Tema",
        theme_light: "Aydınlık",
        theme_dark: "Karanlık",
        setting_bgm: "Müzik Seviyesi",
        setting_sfx: "Ses Efektleri",
        reset_progress: "İlerlemeyi Sıfırla",
        skip: "Atla",
        next_step: "Devam Et",
        continue_level: "Kaldığınız Bölüm: ",
        tut_step_1: "Number Quest'e Hoş Geldiniz! Amacınız başlangıç sayısından yola çıkarak petek üzerindeki sayıları birleştirip hedef sayıya ulaşmaktır.",
        tut_step_2: "Alt kısımdaki operatör barından yapmak istediğiniz matematiksel işlemi seçebilirsiniz. '+' operatörünü seçelim.",
        tut_step_3: "Şimdi yeşil halkalı aktif sayımızın yanındaki parlayan komşu sayıya dokunarak toplama işlemini gerçekleştirin!",
        tut_step_4: "Harika! Hedefe ulaştığınızda bölüm tamamlanacaktır. Takılırsanız 'Geri Al' veya 'Sıfırla' butonlarını kullanabilirsiniz. Bol şans!",
        
        // Roadmap / Theme/ Stars
        roadmap_tab: "Harita",
        themes_tab: "Temalar",
        stars_tab: "Yıldızlar",
        roadmap_title: "Yol Haritası",
        themes_title: "Zorluk Temaları",
        stars_title: "Yıldız Limitleri",
        stars_intro: "3 Yıldız kazanmak için zaman sınırları:",
        stars_footer: "Zorluk arttıkça, 3 yıldız kazanmak için tanınan süre logaritmik olarak genişler.",
        theme_easy_desc: "Yeşil ve pastel tonlar. Doğa sesleri ve basit bulmacalar.",
        theme_normal_desc: "Mavi ve gümüş tonları. Odaklanmış teknolojik atmosfer.",
        theme_hard_desc: "Mor ve neon renkler. Hızlı ritimli müzikler ve siberpunk tasarım.",
        theme_impossible_desc: "Turuncu ve koyu altın. Yoğun stres ve volkanik magma teması.",
        theme_suicide_desc: "Kan kırmızısı ve kömür karası. Kaotik ve distopik uzay boşluğu.",
        achievements_tab: "Başarımlar",
        achievements_title: "Başarımlar",
        daily_tab: "Günün Sorusu",
        shop_tab: "Mağaza",
        shop_title: "Kozmetik Mağazası",
        shop_subtitle: "Yıldızlarınızı harcayarak yeni temalar satın alın!",
        theme_classic_desc: "Varsayılan koyu mavi/siber tema.",
        theme_neon_desc: "Canlı pembe ve parlak sarı renkler.",
        theme_retro_desc: "Piksel hissi veren yeşil CRT teması.",
        achievement_unlocked: "Başarım Kazanıldı!",
        game_over_title: "Hamleler Bitti!",
        game_over_desc: "Bu bulmaca için hamle sınırına ulaştınız. Tekrar deneyin!",
        retry: "Tekrar Dene",
        home: "Ana Menü",
        close: "Kapat"
    },
    en: {
        subtitle: "Mobile Math Puzzle Game",
        play: "Play",
        settings: "Settings",
        level: "Level",
        target: "TARGET",
        current: "CURRENT",
        completed: "LEVEL COMPLETED!",
        time: "Time:",
        best_time: "Best:",
        next: "Next Level",
        settings_title: "Advanced Settings",
        setting_language: "Language",
        setting_theme: "Theme",
        theme_light: "Light",
        theme_dark: "Dark",
        setting_bgm: "Music Volume",
        setting_sfx: "SFX Volume",
        reset_progress: "Reset Progress",
        skip: "Skip",
        next_step: "Continue",
        continue_level: "Level Left Off: ",
        tut_step_1: "Welcome to Number Quest! Your goal is to combine numbers on the honeycomb to reach the target number.",
        tut_step_2: "You can select the math operation you want to perform from the operator bar below. Let's select '+'.",
        tut_step_3: "Now tap on the glowing neighbor node next to our active green-circled number to add it!",
        tut_step_4: "Great! The level completes when you match the target. Use 'Undo' or 'Reset' if you get stuck. Good luck!",
        
        // Roadmap / Theme/ Stars
        roadmap_tab: "Roadmap",
        themes_tab: "Themes",
        stars_tab: "Stars",
        roadmap_title: "Progress Map",
        themes_title: "Difficulty Themes",
        stars_title: "Star Limits",
        stars_intro: "Time limits to earn 3 stars:",
        stars_footer: "As difficulty increases, the time window to earn 3 stars expands logarithmically.",
        theme_easy_desc: "Green and pastel tones. Relaxing nature sounds and simple puzzles.",
        theme_normal_desc: "Blue and silver tones. Focus-oriented technological atmosphere.",
        theme_hard_desc: "Purple and neon colors. Energetic fast-paced music and cyberpunk design.",
        theme_impossible_desc: "Orange and dark gold. Intense stress and volcanic magma theme.",
        theme_suicide_desc: "Blood red and charcoal black. Chaotic and dystopian cosmic void.",
        achievements_tab: "Achievements",
        achievements_title: "Achievements",
        daily_tab: "Daily Challenge",
        shop_tab: "Shop",
        shop_title: "Cosmetic Shop",
        shop_subtitle: "Spend your stars to buy new themes!",
        theme_classic_desc: "Default dark blue/cyber theme.",
        theme_neon_desc: "Vibrant pink and bright yellow colors.",
        theme_retro_desc: "Green CRT theme with pixel vibe.",
        achievement_unlocked: "Achievement Unlocked!",
        game_over_title: "Out of Moves!",
        game_over_desc: "You reached the move limit for this puzzle. Try again!",
        retry: "Retry",
        home: "Main Menu",
        close: "Close"
    }
};

// ==========================================================================
// SYNTHESIZED SOUND SYSTEM (Web Audio API)
// ==========================================================================
class SoundController {
    constructor() {
        this.ctx = null;
        this.bgmOscs = [];
        this.bgmVolumeNode = null;
        this.sfxVolumeNode = null;
        this.bgmVolume = 0.5;
        this.sfxVolume = 0.7;
        this.currentBgmTimeout = null;
        this.isPlayingBGM = false;
    }

    init() {
        if (this.ctx) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        
        this.ctx = new AudioContext();
        
        // Volume configurations
        this.bgmVolumeNode = this.ctx.createGain();
        this.sfxVolumeNode = this.ctx.createGain();
        
        this.bgmVolumeNode.gain.value = this.bgmVolume;
        this.sfxVolumeNode.gain.value = this.sfxVolume;
        
        this.bgmVolumeNode.connect(this.ctx.destination);
        this.sfxVolumeNode.connect(this.ctx.destination);
        
        this.startBGM();
    }

    setBGMVolume(val) {
        this.bgmVolume = val / 100;
        if (this.bgmVolumeNode) {
            this.bgmVolumeNode.gain.value = this.bgmVolume;
        }
        if (this.bgmVolume > 0 && !this.isPlayingBGM) {
            this.startBGM();
        }
    }

    setSFXVolume(val) {
        this.sfxVolume = val / 100;
        if (this.sfxVolumeNode) {
            this.sfxVolumeNode.gain.value = this.sfxVolume;
        }
    }

    playClick() {
        if (!this.ctx || this.sfxVolume <= 0) return;
        this.ctx.resume();
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.connect(gain);
        gain.connect(this.sfxVolumeNode);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.08);
        
        gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.09);
    }

    playError() {
        if (!this.ctx || this.sfxVolume <= 0) return;
        this.ctx.resume();
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.connect(gain);
        gain.connect(this.sfxVolumeNode);
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(80, this.ctx.currentTime + 0.25);
        
        gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.26);
    }

    playSuccess() {
        if (!this.ctx || this.sfxVolume <= 0) return;
        this.ctx.resume();
        
        const now = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
        
        notes.forEach((freq, index) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.connect(gain);
            gain.connect(this.sfxVolumeNode);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + index * 0.08);
            
            gain.gain.setValueAtTime(0, now + index * 0.08);
            gain.gain.linearRampToValueAtTime(0.15, now + index * 0.08 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.2);
            
            osc.start(now + index * 0.08);
            osc.stop(now + index * 0.08 + 0.22);
        });
    }

    startBGM() {
        if (!this.ctx || this.bgmVolume <= 0 || this.isPlayingBGM) return;
        this.isPlayingBGM = true;
        this.playChordProgression();
    }

    playChordProgression() {
        if (!this.isPlayingBGM || this.bgmVolume <= 0) return;
        
        const chords = [
            [130.81, 164.81, 196.00], // C3, E3, G3
            [110.07, 130.81, 164.81], // A2, C3, E3
            [87.31, 130.81, 174.61],  // F2, C3, F3
            [98.00, 146.83, 196.00]   // G2, D3, G3
        ];
        
        let currentChord = 0;
        
        const playNext = () => {
            if (!this.isPlayingBGM || this.bgmVolume <= 0) return;
            const now = this.ctx.currentTime;
            const freqs = chords[currentChord];
            
            this.bgmOscs = freqs.map(freq => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now);
                
                // Slow LFO-like pan/vibrato
                osc.frequency.linearRampToValueAtTime(freq + (Math.random() * 2 - 1), now + 4);
                
                gain.gain.setValueAtTime(0, now);
                gain.gain.linearRampToValueAtTime(0.08, now + 1.5);
                gain.gain.linearRampToValueAtTime(0, now + 4);
                
                osc.connect(gain);
                gain.connect(this.bgmVolumeNode);
                
                osc.start(now);
                osc.stop(now + 4);
                return osc;
            });
            
            currentChord = (currentChord + 1) % chords.length;
            this.currentBgmTimeout = setTimeout(playNext, 3800);
        };
        
        playNext();
    }

    stopBGM() {
        this.isPlayingBGM = false;
        clearTimeout(this.currentBgmTimeout);
        this.bgmOscs.forEach(osc => {
            try { osc.stop(); } catch(e) {}
        });
        this.bgmOscs = [];
    }
}

const Audio = new SoundController();

// Game Balance configurations
const HINT_COST = 3;

// ==========================================================================
// GAME STATE & CONFIGURATION
// ==========================================================================
const Game = {
    // Progress
    currentLevel: 1,
    maxUnlockedLevel: 1,
    levelStars: {},     // levelNum -> stars (1-3)
    totalStars: 0,      // Total accumulated stars pool
    difficulty: 'EASY', // EASY, NORMAL, HARD, IMPOSSIBLE, SUICIDE
    bestTimes: {},      // levelNum -> bestTimeSeconds

    // Move Limits
    movesLeft: 0,
    maxMoves: 0,
    undoCount: 0,
    resetCount: 0,
    perfectClearsCount: 0,

    // Shop & Cosmetics
    activeThemeStyle: 'classic', // classic, neon, retro
    unlockedThemes: ['classic'],

    // Achievements Tracker
    achievements: {
        first_step: false,
        genius: false,
        cosmetic_lover: false,
        speed_solver: false,
        persistent: false,
        god_mode: false
    },

    // Daily Challenge
    isDailyChallenge: false,
    dailySeed: 0,
    lastCompletedDaily: '',

    // Level Data
    grid: [],           // list of nodes: { id, q, r, val, x, y }
    connections: [],    // list of edges between node ids
    startNodeId: null,
    activeNodeId: null,
    targetValue: 0,
    currentValue: 0,
    activeOperator: '+',

    // Game states
    history: [],        // path history stack: { nodeId, value, operator }
    visited: new Set(), // set of visited node IDs in path

    // Timer & Stars
    timerInterval: null,
    startTime: null,
    elapsedSeconds: 0,
    starsCount: 3,

    // Settings
    language: 'tr',
    theme: 'dark',

    // Tutorial state
    tutorialActive: false,
    tutorialStep: 0,
    isFirstPlay: true
};

// Difficulty specs
const DIFFICULTY_TIERS = {
    EASY: { minLvl: 1, maxLvl: 50, size: 7, pathLen: 2, badgeClass: 'badge-easy', stars: { 3: 20, 2: 45 } },
    NORMAL: { minLvl: 51, maxLvl: 100, size: 10, pathLen: 3, badgeClass: 'badge-normal', stars: { 3: 45, 2: 120 } },
    HARD: { minLvl: 101, maxLvl: 150, size: 12, pathLen: 4, badgeClass: 'badge-hard', stars: { 3: 90, 2: 240 } },
    IMPOSSIBLE: { minLvl: 151, maxLvl: 200, size: 15, pathLen: 5, badgeClass: 'badge-impossible', stars: { 3: 180, 2: 480 } },
    SUICIDE: { minLvl: 201, maxLvl: 999, size: 19, pathLen: 6, badgeClass: 'badge-suicide', stars: { 3: 300, 2: 900 } }
};

// ==========================================================================
// DOM ELEMENTS
// ==========================================================================
const DOM = {
    body: document.body,
    screens: document.querySelectorAll('.screen'),
    startScreen: document.getElementById('start-screen'),
    gameScreen: document.getElementById('game-screen'),
    winScreen: document.getElementById('win-screen'),
    settingsModal: document.getElementById('settings-modal'),
    tutorialOverlay: document.getElementById('tutorial-overlay'),
    
    // Roadmap Screen & Modals mappings
    roadmapScreen: document.getElementById('roadmap-screen'),
    themesModal: document.getElementById('themes-modal'),
    starsModal: document.getElementById('stars-modal'),
    btnMenuRoadmap: document.getElementById('btn-menu-roadmap'),
    btnMenuThemes: document.getElementById('btn-menu-themes'),
    btnMenuStars: document.getElementById('btn-menu-stars'),
    btnRoadmapBack: document.getElementById('btn-roadmap-back'),
    closeThemesBtn: document.getElementById('close-themes-btn'),
    closeStarsBtn: document.getElementById('close-stars-btn'),
    roadmapThemeBadge: document.getElementById('roadmap-theme-badge'),
    roadmapScrollContainer: document.getElementById('roadmap-scroll-container'),
    roadmapSvgPath: document.getElementById('roadmap-svg-path'),
    roadmapNodesContainer: document.getElementById('roadmap-nodes-container'),
    
    // Header
    levelNumber: document.getElementById('level-number'),
    difficultyBadge: document.getElementById('difficulty-badge'),
    timerText: document.getElementById('timer-text'),
    stars: [
        document.getElementById('star-1'),
        document.getElementById('star-2'),
        document.getElementById('star-3')
    ],

    // Values
    targetValue: document.getElementById('target-value'),
    currentValue: document.getElementById('current-value'),

    // Board
    boardSvg: document.getElementById('board-svg'),
    boardNodes: document.getElementById('board-nodes'),
    boardContainer: document.getElementById('board-container'),

    // Control buttons
    playBtn: document.getElementById('play-button'),
    menuSettingsBtn: document.getElementById('menu-settings-button'),
    gameSettingsBtn: document.getElementById('game-settings-button'),
    closeSettingsBtn: document.getElementById('close-settings-btn'),
    btnHome: document.getElementById('btn-home'),
    btnUndo: document.getElementById('btn-undo'),
    btnReset: document.getElementById('btn-reset'),
    btnHint: document.getElementById('btn-hint'),
    hintToast: document.getElementById('hint-toast'),
    hintText: document.getElementById('hint-text'),
    closeHintBtn: document.getElementById('close-hint-btn'),
    nextLevelBtn: document.getElementById('next-level-btn'),

    // Operator bar
    opButtons: document.querySelectorAll('.op-btn'),

    // Settings inputs
    langToggleBtn: document.getElementById('lang-toggle-btn'),
    themeSwitch: document.getElementById('theme-switch'),
    bgmSlider: document.getElementById('bgm-slider'),
    sfxSlider: document.getElementById('sfx-slider'),
    bgmVal: document.getElementById('bgm-val'),
    sfxVal: document.getElementById('sfx-val'),
    resetProgressBtn: document.getElementById('reset-progress-btn'),

    // Success Screen Values
    winTime: document.getElementById('win-time'),
    winBestTime: document.getElementById('win-best-time'),
    winStars: [
        document.getElementById('win-star-1'),
        document.getElementById('win-star-2'),
        document.getElementById('win-star-3')
    ],

    tutorialText: document.getElementById('tutorial-text'),
    tutorialSkip: document.getElementById('tutorial-skip'),
    tutorialNext: document.getElementById('tutorial-next'),

    // Extended features DOM additions
    movesText: document.getElementById('moves-text'),
    btnMenuDaily: document.getElementById('btn-menu-daily'),
    btnMenuShop: document.getElementById('btn-menu-shop'),
    btnMenuAchievements: document.getElementById('btn-menu-achievements'),
    achievementsModal: document.getElementById('achievements-modal'),
    closeAchievementsBtn: document.getElementById('close-achievements-btn'),
    achievementsContainer: document.getElementById('achievements-container'),
    shopModal: document.getElementById('shop-modal'),
    closeShopBtn: document.getElementById('close-shop-btn'),
    gameOverModal: document.getElementById('game-over-modal'),
    btnGameOverReset: document.getElementById('btn-game-over-reset'),
    btnGameOverHome: document.getElementById('btn-game-over-home'),
    perfectSplash: document.getElementById('perfect-splash'),
    achievementToast: document.getElementById('achievement-toast'),
    achievementDesc: document.getElementById('achievement-desc')
};

// ==========================================================================
// CORE GAME LAUNCH & EVENT BINDINGS
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    applyTheme();
    updateDifficulty(); // Apply visual theme based on current level progress immediately on load
    updateLocalization();
    checkAchievements();
    setupEventListeners();
});

function setupEventListeners() {
    // Navigation / Screen controls
    DOM.playBtn.addEventListener('click', () => {
        Audio.init();
        Audio.playClick();
        showScreen('game-screen');
        startGame();
    });

    DOM.menuSettingsBtn.addEventListener('click', () => {
        Audio.init();
        Audio.playClick();
        openSettings();
    });

    DOM.gameSettingsBtn.addEventListener('click', () => {
        Audio.playClick();
        openSettings();
    });

    DOM.closeSettingsBtn.addEventListener('click', () => {
        Audio.playClick();
        closeSettings();
    });

    DOM.btnHome.addEventListener('click', () => {
        Audio.playClick();
        stopTimer();
        showScreen('start-screen');
    });

    // Control buttons
    DOM.btnUndo.addEventListener('click', () => {
        if (Game.tutorialActive) return; // Prevent during tutorial steps
        undoLastMove();
    });

    DOM.btnReset.addEventListener('click', () => {
        if (Game.tutorialActive) return;
        resetCurrentLevel();
    });

    DOM.nextLevelBtn.addEventListener('click', () => {
        Audio.playClick();
        hideWinOverlay();
        goToNextLevel();
    });

    // Operator selection
    DOM.opButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            Audio.playClick();
            DOM.opButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            Game.activeOperator = btn.getAttribute('data-op');
            
            if (Game.tutorialActive && Game.tutorialStep === 1 && Game.activeOperator === '+') {
                nextTutorialStep();
            }
        });
    });

    // Settings actions
    DOM.langToggleBtn.addEventListener('click', () => {
        Audio.playClick();
        Game.language = Game.language === 'tr' ? 'en' : 'tr';
        updateLocalization();
        saveSettings();
    });

    DOM.themeSwitch.addEventListener('change', (e) => {
        Audio.playClick();
        Game.theme = e.target.checked ? 'dark' : 'light';
        applyTheme();
        saveSettings();
    });

    DOM.bgmSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        DOM.bgmVal.textContent = `${val}%`;
        Audio.setBGMVolume(val);
    });
    DOM.bgmSlider.addEventListener('change', saveSettings);

    DOM.sfxSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        DOM.sfxVal.textContent = `${val}%`;
        Audio.setSFXVolume(val);
    });
    DOM.sfxSlider.addEventListener('change', () => {
        Audio.playClick();
        saveSettings();
    });

    DOM.resetProgressBtn.addEventListener('click', () => {
        Audio.playError();
        if (confirm(Game.language === 'tr' ? "İlerlemeyi sıfırlamak istediğinize emin misiniz?" : "Are you sure you want to reset your progress?")) {
            localStorage.clear();
            Game.currentLevel = 1;
            Game.maxUnlockedLevel = 1;
            Game.levelStars = {};
            Game.totalStars = 0;
            Game.bestTimes = {};
            Game.isFirstPlay = true;
            Game.perfectClearsCount = 0;
            Game.activeThemeStyle = 'classic';
            Game.unlockedThemes = ['classic'];
            Game.achievements = {
                first_step: false,
                genius: false,
                cosmetic_lover: false,
                speed_solver: false,
                persistent: false,
                god_mode: false
            };
            Game.lastCompletedDaily = '';
            loadSettings();
            updateStartLevelDisplay();
            updateStarsHUD();
            applyThemeStyle('classic');
            closeSettings();
            showScreen('start-screen');
        }
    });

    // Tutorial buttons
    DOM.tutorialSkip.addEventListener('click', () => {
        Audio.playClick();
        endTutorial();
    });
    DOM.tutorialNext.addEventListener('click', () => {
        Audio.playClick();
        nextTutorialStep();
    });

    // Roadmap and Info Modals navigation
    DOM.btnMenuRoadmap.addEventListener('click', () => {
        Audio.init();
        Audio.playClick();
        showScreen('roadmap-screen');
        renderRoadmap();
    });

    DOM.btnRoadmapBack.addEventListener('click', () => {
        Audio.playClick();
        showScreen('start-screen');
    });

    DOM.btnMenuThemes.addEventListener('click', () => {
        Audio.init();
        Audio.playClick();
        DOM.themesModal.classList.add('active');
    });

    DOM.closeThemesBtn.addEventListener('click', () => {
        Audio.playClick();
        DOM.themesModal.classList.remove('active');
    });

    DOM.btnMenuStars.addEventListener('click', () => {
        Audio.init();
        Audio.playClick();
        DOM.starsModal.classList.add('active');
    });

    DOM.closeStarsBtn.addEventListener('click', () => {
        Audio.playClick();
        DOM.starsModal.classList.remove('active');
    });

    DOM.btnHint.addEventListener('click', () => {
        purchaseAndShowHint();
    });

    DOM.closeHintBtn.addEventListener('click', () => {
        Audio.playClick();
        DOM.hintToast.classList.remove('active');
    });

    DOM.btnMenuDaily.addEventListener('click', () => {
        Audio.init();
        Audio.playClick();
        startDailyChallenge();
    });

    DOM.btnMenuShop.addEventListener('click', () => {
        Audio.init();
        Audio.playClick();
        openShop();
    });

    DOM.closeShopBtn.addEventListener('click', () => {
        Audio.playClick();
        closeShop();
    });

    DOM.btnMenuAchievements.addEventListener('click', () => {
        Audio.init();
        Audio.playClick();
        openAchievements();
    });

    DOM.closeAchievementsBtn.addEventListener('click', () => {
        Audio.playClick();
        closeAchievements();
    });

    DOM.btnGameOverReset.addEventListener('click', () => {
        Audio.playClick();
        DOM.gameOverModal.classList.remove('active');
        resetLevelState();
    });

    DOM.btnGameOverHome.addEventListener('click', () => {
        Audio.playClick();
        DOM.gameOverModal.classList.remove('active');
        showScreen('start-screen');
    });

    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
        btn.addEventListener('click', () => {
            Audio.playClick();
            const themeName = btn.getAttribute('data-theme-btn');
            handleShopAction(themeName);
        });
    });
}

function showScreen(screenId) {
    DOM.screens.forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ==========================================================================
// LOCAL STORAGE & SETTINGS MANAGEMENT
// ==========================================================================
function saveSettings() {
    const data = {
        level: Game.currentLevel,
        maxUnlockedLevel: Game.maxUnlockedLevel,
        levelStars: Game.levelStars,
        totalStars: Game.totalStars,
        bestTimes: Game.bestTimes,
        language: Game.language,
        theme: Game.theme,
        bgmVolume: DOM.bgmSlider.value,
        sfxVolume: DOM.sfxSlider.value,
        isFirstPlay: Game.isFirstPlay,
        perfectClearsCount: Game.perfectClearsCount,
        activeThemeStyle: Game.activeThemeStyle,
        unlockedThemes: Game.unlockedThemes,
        achievements: Game.achievements,
        lastCompletedDaily: Game.lastCompletedDaily
    };
    localStorage.setItem('number_quest_data_v2', JSON.stringify(data));
}

function loadSettings() {
    const raw = localStorage.getItem('number_quest_data_v2');
    if (raw) {
        try {
            const data = JSON.parse(raw);
            Game.currentLevel = data.level || 1;
            Game.maxUnlockedLevel = data.maxUnlockedLevel || data.level || 1;
            Game.levelStars = data.levelStars || {};
            Game.totalStars = data.totalStars || 0;
            Game.bestTimes = data.bestTimes || {};
            Game.language = data.language || 'tr';
            Game.theme = data.theme || 'dark';
            Game.isFirstPlay = data.isFirstPlay !== undefined ? data.isFirstPlay : true;
            
            // Unpack new properties
            Game.perfectClearsCount = data.perfectClearsCount || 0;
            Game.activeThemeStyle = data.activeThemeStyle || 'classic';
            Game.unlockedThemes = data.unlockedThemes || ['classic'];
            Game.achievements = Object.assign({
                first_step: false,
                genius: false,
                cosmetic_lover: false,
                speed_solver: false,
                persistent: false,
                god_mode: false
            }, data.achievements);
            Game.lastCompletedDaily = data.lastCompletedDaily || '';
            
            // Apply Sliders
            DOM.bgmSlider.value = data.bgmVolume !== undefined ? data.bgmVolume : 80;
            DOM.sfxSlider.value = data.sfxVolume !== undefined ? data.sfxVolume : 90;
            DOM.bgmVal.textContent = `${DOM.bgmSlider.value}%`;
            DOM.sfxVal.textContent = `${DOM.sfxSlider.value}%`;
            
            Audio.bgmVolume = DOM.bgmSlider.value / 100;
            Audio.sfxVolume = DOM.sfxSlider.value / 100;
            
            updateStarsHUD();
            applyThemeStyle(Game.activeThemeStyle);
        } catch(e) {
            console.error("Local storage loading error", e);
        }
    }
}

function applyTheme() {
    if (Game.theme === 'dark') {
        DOM.body.classList.add('dark-theme');
        DOM.body.classList.remove('light-theme');
        DOM.themeSwitch.checked = true;
    } else {
        DOM.body.classList.add('light-theme');
        DOM.body.classList.remove('dark-theme');
        DOM.themeSwitch.checked = false;
    }
}

function updateStartLevelDisplay() {
    const startLevelEl = document.getElementById('start-level-number');
    if (startLevelEl) {
        if (Game.language === 'tr') {
            startLevelEl.textContent = `Seviye ${Game.currentLevel}`;
        } else {
            startLevelEl.textContent = `Level ${Game.currentLevel}`;
        }
    }
}

function updateLocalization() {
    const textMap = translations[Game.language];
    
    // Find all tags with data-loc and replace content
    document.querySelectorAll('[data-loc]').forEach(el => {
        const key = el.getAttribute('data-loc');
        if (textMap[key]) {
            el.textContent = textMap[key];
        }
    });

    // Settings Toggle button label
    DOM.langToggleBtn.textContent = Game.language.toUpperCase();
    
    // Update main level selector label
    updateStartLevelDisplay();
}

function openSettings() {
    DOM.settingsModal.classList.add('active');
}

function closeSettings() {
    DOM.settingsModal.classList.remove('active');
}

// ==========================================================================
// LEVEL SETUP & MATH LOGIC
// ==========================================================================
function updateDifficulty() {
    let tier = 'EASY';
    for (const [key, val] of Object.entries(DIFFICULTY_TIERS)) {
        if (Game.currentLevel >= val.minLvl && Game.currentLevel <= val.maxLvl) {
            tier = key;
            break;
        }
    }
    Game.difficulty = tier;
    
    // Dynamically apply visual theme color system
    applyThemeForDifficulty(tier);
    
    // Update Badge
    const spec = DIFFICULTY_TIERS[tier];
    DOM.difficultyBadge.textContent = tier;
    DOM.difficultyBadge.className = `badge ${spec.badgeClass}`;
}

function startGame() {
    updateDifficulty();
    
    if (Game.isDailyChallenge) {
        DOM.levelNumber.textContent = Game.language === 'tr' ? "Günün Sorusu" : "Daily Challenge";
        DOM.difficultyBadge.textContent = "DAILY";
        DOM.difficultyBadge.className = "badge badge-hard";
        Game.maxMoves = 4; // 4 moves for daily puzzle
    } else {
        DOM.levelNumber.textContent = Game.currentLevel;
        const spec = DIFFICULTY_TIERS[Game.difficulty];
        Game.maxMoves = spec.pathLen;
    }
    
    updateStartLevelDisplay();
    generatePuzzle();
    resetLevelState();
    
    // Clear stats for perfect solution check
    Game.resetCount = 0;
    Game.undoCount = 0;
    
    startTimer();
    
    if (Game.currentLevel === 1 && Game.isFirstPlay && !Game.isDailyChallenge) {
        startTutorial();
    }
}

function resetLevelState() {
    Game.history = [];
    Game.visited.clear();
    Game.currentValue = Game.grid.find(n => n.id === Game.startNodeId).val;
    Game.activeNodeId = Game.startNodeId;
    Game.visited.add(Game.startNodeId);
    
    Game.movesLeft = Game.maxMoves;
    Game.resetCount++;
    
    if (DOM.hintToast) {
        DOM.hintToast.classList.remove('active');
    }
    if (DOM.gameOverModal) {
        DOM.gameOverModal.classList.remove('active');
    }
    
    updateMovesDisplay();
    
    DOM.currentValue.textContent = Game.currentValue;
    DOM.currentValue.classList.add('pulse');
    setTimeout(() => DOM.currentValue.classList.remove('pulse'), 300);

    // Default active operator to '+'
    DOM.opButtons.forEach(b => b.classList.remove('active'));
    DOM.opButtons[0].classList.add('active');
    Game.activeOperator = '+';

    updateBoardInteraction();
}

function goToNextLevel() {
    Game.currentLevel++;
    saveSettings();
    startGame();
}

// ==========================================================================
// HEXAGON GRID MATH & GENERATOR
// ==========================================================================
function generatePuzzle() {
    const spec = DIFFICULTY_TIERS[Game.difficulty];
    const size = spec.size;
    const pathLen = spec.pathLen;

    // Generate coordinate list for honeycomb using BFS from center (0,0)
    let gridCoords = [{ q: 0, r: 0 }];
    const neighborsOffset = [
        { q: 1, r: 0 }, { q: 1, r: -1 }, { q: 0, r: -1 },
        { q: -1, r: 0 }, { q: -1, r: 1 }, { q: 0, r: 1 }
    ];

    let queue = [{ q: 0, r: 0 }];
    let visitedCoords = new Set(["0,0"]);

    while (gridCoords.length < size && queue.length > 0) {
        let curr = queue.shift();
        
        // Randomize offsets to create organic grid layouts
        let offsets = [...neighborsOffset].sort(() => Math.random() - 0.5);
        for (let offset of offsets) {
            let nq = curr.q + offset.q;
            let nr = curr.r + offset.r;
            let key = `${nq},${nr}`;
            
            if (!visitedCoords.has(key)) {
                visitedCoords.add(key);
                let newCoord = { q: nq, r: nr };
                gridCoords.push(newCoord);
                queue.push(newCoord);
                
                if (gridCoords.length >= size) break;
            }
        }
    }

    // Hex board configuration
    const rect = DOM.boardContainer.getBoundingClientRect();
    const width = rect.width || 340;
    const height = rect.height || 360;
    const cx = width / 2;
    const cy = height / 2;
    
    // Choose radius dynamically based on layout limits
    const hexR = Math.max(30, Math.min(38, Math.floor(width / (5 * 1.5))));
    const spacingX = hexR * 1.5;
    const spacingY = hexR * Math.sqrt(3);

    // Map axial coordinates to screen pixels
    Game.grid = gridCoords.map((coord, i) => {
        return {
            id: i,
            q: coord.q,
            r: coord.r,
            val: 0,
            x: cx + spacingX * (coord.q + coord.r / 2),
            y: cy + spacingY * coord.r
        };
    });

    // Build connections/edges between adjacent nodes
    Game.connections = [];
    for (let i = 0; i < Game.grid.length; i++) {
        for (let j = i + 1; j < Game.grid.length; j++) {
            let n1 = Game.grid[i];
            let n2 = Game.grid[j];
            let dq = n1.q - n2.q;
            let dr = n1.r - n2.r;
            // Axial distance formula
            if ((Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2 === 1) {
                Game.connections.push({ from: n1.id, to: n2.id });
            }
        }
    }

    // SOLVABILITY GUARANTEED WALK ALGORITHM
    let attempts = 0;
    let targetMet = false;
    let path = [];
    let pathVals = [];

    while (!targetMet && attempts < 500) {
        attempts++;
        
        // Reset node values for clean walk
        Game.grid.forEach(n => n.val = 0);
        
        // 1. Pick a random node as start
        let startNode = Game.grid[Math.floor(getRandom() * Game.grid.length)];
        Game.startNodeId = startNode.id;
        
        // 2. Perform solvable path walk
        path = [startNode.id];
        
        let startValMin = 2;
        let startValMax = 9;
        if (Game.difficulty === 'IMPOSSIBLE') {
            startValMin = 5;
            startValMax = 15;
        } else if (Game.difficulty === 'SUICIDE') {
            startValMin = 10;
            startValMax = 30;
        }
        let startVal = Math.floor(getRandom() * (startValMax - startValMin + 1)) + startValMin;
        startNode.val = startVal;
        
        pathVals = [startVal];
        let currentWalkNode = startNode.id;
        
        let operators = ['+', '-', '*'];
        if (Game.difficulty === 'IMPOSSIBLE' || Game.difficulty === 'SUICIDE') {
            operators = ['+', '+', '-', '*', '*']; // Bias towards growth
        }
        
        let walkSuccessful = true;
        for (let s = 0; s < pathLen; s++) {
            let neighbors = Game.connections.filter(c => c.from === currentWalkNode || c.to === currentWalkNode)
                .map(c => c.from === currentWalkNode ? c.to : c.from)
                .filter(nid => !path.includes(nid));

            if (neighbors.length === 0) {
                walkSuccessful = false;
                break;
            }

            let nextNodeId = neighbors[Math.floor(getRandom() * neighbors.length)];
            let nextNode = Game.grid.find(n => n.id === nextNodeId);

            let op = operators[Math.floor(getRandom() * operators.length)];
            let opVal = 0;
            let nextResult = 0;
            let prevVal = pathVals[pathVals.length - 1];

            if (op === '*') {
                let maxMult = 4;
                if (Game.difficulty === 'IMPOSSIBLE') maxMult = 5;
                if (Game.difficulty === 'SUICIDE') maxMult = 6;
                opVal = Math.floor(getRandom() * (maxMult - 1)) + 2;
                nextResult = prevVal * opVal;
            } else if (op === '+') {
                let maxAdd = 12;
                if (Game.difficulty === 'IMPOSSIBLE') maxAdd = 25;
                if (Game.difficulty === 'SUICIDE') maxAdd = 50;
                opVal = Math.floor(getRandom() * maxAdd) + 1;
                nextResult = prevVal + opVal;
            } else { // '-'
                let maxSub = Math.max(5, prevVal - 1);
                if (Game.difficulty === 'IMPOSSIBLE') maxSub = Math.min(maxSub, 30);
                if (Game.difficulty === 'SUICIDE') maxSub = Math.min(maxSub, 50);
                opVal = Math.floor(getRandom() * maxSub) + 1;
                nextResult = prevVal - opVal;
            }

            nextNode.val = opVal;
            path.push(nextNodeId);
            pathVals.push(nextResult);
            currentWalkNode = nextNodeId;
        }
        
        if (walkSuccessful) {
            let finalVal = pathVals[pathVals.length - 1];
            if (Game.difficulty === 'IMPOSSIBLE' && finalVal >= 100) {
                targetMet = true;
            } else if (Game.difficulty === 'SUICIDE' && finalVal >= 1000) {
                targetMet = true;
            } else if (Game.difficulty !== 'IMPOSSIBLE' && Game.difficulty !== 'SUICIDE') {
                targetMet = true;
            }
            if (targetMet) {
                Game.targetValue = finalVal;
            }
        }
    }

    if (!targetMet) {
        Game.targetValue = pathVals[pathVals.length - 1];
    }
    DOM.targetValue.textContent = Game.targetValue;

    // 3. Fill out the remaining empty nodes in the grid with random values
    Game.grid.forEach(node => {
        if (node.val === 0) {
            let maxRand = 10;
            if (Game.difficulty === 'IMPOSSIBLE') maxRand = 20;
            if (Game.difficulty === 'SUICIDE') maxRand = 30;
            node.val = Math.floor(getRandom() * maxRand) + 1;
        }
    });

    renderBoard();
}

// Draw nodes and SVG connections
function renderBoard() {
    DOM.boardNodes.innerHTML = '';
    DOM.boardSvg.innerHTML = `
        <defs>
            <linearGradient id="cyan-purple-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--neon-cyan)" />
                <stop offset="100%" stop-color="var(--neon-purple)" />
            </linearGradient>
        </defs>
    `;

    // Draw connection lines
    Game.connections.forEach((conn, index) => {
        let fromNode = Game.grid.find(n => n.id === conn.from);
        let toNode = Game.grid.find(n => n.id === conn.to);
        
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", fromNode.x);
        line.setAttribute("y1", fromNode.y);
        line.setAttribute("x2", toNode.x);
        line.setAttribute("y2", toNode.y);
        line.setAttribute("id", `line-${conn.from}-${conn.to}`);
        DOM.boardSvg.appendChild(line);
    });

    // Draw Hexagon Nodes
    Game.grid.forEach(node => {
        const hex = document.createElement('div');
        hex.className = 'hex-node';
        hex.style.left = `${node.x}px`;
        hex.style.top = `${node.y}px`;
        hex.setAttribute('data-id', node.id);
        
        hex.innerHTML = `
            <div class="hex-inner">
                <span class="hex-text">${node.val}</span>
            </div>
        `;
        
        hex.addEventListener('click', () => {
            onNodeClick(node.id);
        });

        DOM.boardNodes.appendChild(hex);
    });
}

function updateBoardInteraction() {
    // Dynamic interactive node styles based on active selection
    const activeNode = Game.grid.find(n => n.id === Game.activeNodeId);
    
    // Find valid neighbors
    const neighbors = Game.connections.filter(c => c.from === Game.activeNodeId || c.to === Game.activeNodeId)
        .map(c => c.from === Game.activeNodeId ? c.to : c.from);

    const divs = DOM.boardNodes.querySelectorAll('.hex-node');
    divs.forEach(div => {
        const id = parseInt(div.getAttribute('data-id'));
        div.className = 'hex-node'; // Reset classes
        
        if (id === Game.startNodeId) {
            div.classList.add('start');
        }
        if (id === Game.activeNodeId) {
            div.classList.add('active');
        } else if (Game.visited.has(id)) {
            div.classList.add('visited');
        } else if (neighbors.includes(id)) {
            div.classList.add('clickable');
            
            // Special tutorial highlighting helper
            if (Game.tutorialActive && Game.tutorialStep === 2) {
                div.classList.add('tutorial-highlight');
            }
        } else {
            div.classList.add('unreachable');
        }
    });

    // Render active trace lines in SVG
    const lines = DOM.boardSvg.querySelectorAll('line');
    lines.forEach(line => {
        line.classList.remove('active-path');
    });

    for (let k = 0; k < Game.history.length; k++) {
        let fromId = k === 0 ? Game.startNodeId : Game.history[k-1].nodeId;
        let toId = Game.history[k].nodeId;
        
        let pathLine = document.getElementById(`line-${fromId}-${toId}`) || document.getElementById(`line-${toId}-${fromId}`);
        if (pathLine) {
            pathLine.classList.add('active-path');
        }
    }
}

// ==========================================================================
// GAMEPLAY INPUTS & WIN RESOLUTION
// ==========================================================================
function onNodeClick(nodeId) {
    if (Game.visited.has(nodeId)) {
        Audio.playError();
        return; // Node already visited
    }

    const neighbors = Game.connections.filter(c => c.from === Game.activeNodeId || c.to === Game.activeNodeId)
        .map(c => c.from === Game.activeNodeId ? c.to : c.from);

    if (!neighbors.includes(nodeId)) {
        Audio.playError();
        return; // Not a neighbor
    }

    // Step verification during Tutorial
    if (Game.tutorialActive) {
        if (Game.tutorialStep !== 2) {
            Audio.playError();
            return;
        }
    }

    // Execute Mathematical Operation
    const nextNode = Game.grid.find(n => n.id === nodeId);
    const op = Game.activeOperator;
    const operand = nextNode.val;
    let result = Game.currentValue;

    switch (op) {
        case '+': result += operand; break;
        case '-': result -= operand; break;
        case '*': result *= operand; break;
        case '/':
            if (operand === 0 || result % operand !== 0) {
                // Flash Error, division must result in integers
                Audio.playError();
                return;
            }
            result /= operand;
            break;
    }

    Audio.playClick();

    // Push into stack
    Game.history.push({
        nodeId: Game.activeNodeId,
        value: Game.currentValue,
        operator: op
    });

    Game.currentValue = result;
    Game.activeNodeId = nodeId;
    Game.visited.add(nodeId);

    // Decrement moves left
    Game.movesLeft--;
    updateMovesDisplay();

    // Update screen components
    DOM.currentValue.textContent = Game.currentValue;
    DOM.currentValue.classList.add('pulse');
    setTimeout(() => DOM.currentValue.classList.remove('pulse'), 300);

    updateBoardInteraction();

    // Check Win/Fail
    if (Game.currentValue === Game.targetValue) {
        handleWin();
    } else if (Game.movesLeft <= 0) {
        triggerGameOver();
    } else if (Game.tutorialActive && Game.tutorialStep === 2) {
        // Complete tutorial walk trigger
        nextTutorialStep();
    }
}

function undoLastMove() {
    if (Game.history.length === 0) {
        Audio.playError();
        return;
    }
    
    Audio.playClick();
    const last = Game.history.pop();
    
    Game.visited.delete(Game.activeNodeId);
    Game.activeNodeId = last.nodeId;
    Game.currentValue = last.value;
    
    // Return move credit and track undo usage
    Game.movesLeft++;
    Game.undoCount++;
    updateMovesDisplay();
    checkAchievements();
    
    if (DOM.gameOverModal) {
        DOM.gameOverModal.classList.remove('active');
    }
    
    DOM.currentValue.textContent = Game.currentValue;
    DOM.currentValue.classList.add('pulse');
    setTimeout(() => DOM.currentValue.classList.remove('pulse'), 300);

    // Apply old operator
    DOM.opButtons.forEach(b => {
        if (b.getAttribute('data-op') === last.operator) {
            b.classList.add('active');
        } else {
            b.classList.remove('active');
        }
    });
    Game.activeOperator = last.operator;

    updateBoardInteraction();
}

function resetCurrentLevel() {
    Audio.playClick();
    resetLevelState();
}

function handleWin() {
    stopTimer();
    Audio.playSuccess();
    
    if (DOM.hintToast) {
        DOM.hintToast.classList.remove('active');
    }
    
    const elapsed = Game.elapsedSeconds;
    let earnedStars = Game.starsCount;
    const isDaily = Game.isDailyChallenge;
    
    if (isDaily) {
        const dateStr = new Date().toDateString();
        if (Game.lastCompletedDaily !== dateStr) {
            Game.lastCompletedDaily = dateStr;
            Game.totalStars += 10;
            
            const descEl = DOM.winScreen.querySelector('.modal-desc');
            if (descEl) {
                descEl.textContent = Game.language === 'tr' ? 
                    "Günün Sorusu Çözüldü! Büyük Ödül: +10 ⭐" : 
                    "Daily Challenge Solved! Grand Reward: +10 ⭐";
            }
        }
        Game.isDailyChallenge = false;
    } else {
        const best = Game.bestTimes[Game.currentLevel];
        if (best === undefined || elapsed < best) {
            Game.bestTimes[Game.currentLevel] = elapsed;
        }
        
        const prevStars = Game.levelStars[Game.currentLevel] || 0;
        if (Game.starsCount > prevStars) {
            Game.levelStars[Game.currentLevel] = Game.starsCount;
            Game.totalStars += (Game.starsCount - prevStars);
        }
        
        // Perfect Clear combo check: no undos, no resets, and at least 1 move left under limit
        if (Game.undoCount === 0 && Game.resetCount === 0 && Game.movesLeft > 0) {
            Game.perfectClearsCount++;
            Game.totalStars += 2;
            
            if (DOM.perfectSplash) {
                DOM.perfectSplash.classList.add('active');
                setTimeout(() => {
                    DOM.perfectSplash.classList.remove('active');
                }, 2200);
            }
        }
        
        const descEl = DOM.winScreen.querySelector('.modal-desc');
        if (descEl) {
            descEl.textContent = Game.language === 'tr' ? 
                "Hedef sayıya başarıyla ulaştınız!" : 
                "You have successfully reached the target!";
        }
    }

    if (!isDaily && Game.currentLevel === Game.maxUnlockedLevel) {
        Game.maxUnlockedLevel = Math.max(Game.maxUnlockedLevel, Game.currentLevel + 1);
    }
    
    checkAchievements();
    
    saveSettings();
    updateStarsHUD();

    DOM.winTime.textContent = `${elapsed}s`;
    DOM.winBestTime.textContent = `${Game.bestTimes[Game.currentLevel] || elapsed}s`;

    DOM.winStars.forEach((star, index) => {
        star.classList.remove('active');
        if (index < earnedStars) {
            setTimeout(() => {
                star.classList.add('active');
            }, 300 + index * 200);
        }
    });

    showWinOverlay();
}

function showWinOverlay() {
    DOM.winScreen.classList.add('active');
}

function hideWinOverlay() {
    DOM.winScreen.classList.remove('active');
}

// ==========================================================================
// TIMER & STAR DEPLETION SYSTEM
// ==========================================================================
function startTimer() {
    stopTimer();
    Game.startTime = Date.now();
    Game.elapsedSeconds = 0;
    Game.starsCount = 3;

    // Reset stars state
    DOM.stars.forEach(s => {
        s.classList.add('active');
        s.classList.remove('fade');
    });
    DOM.timerText.textContent = "00:00";

    const spec = DIFFICULTY_TIERS[Game.difficulty];

    Game.timerInterval = setInterval(() => {
        Game.elapsedSeconds = Math.floor((Date.now() - Game.startTime) / 1000);
        
        // Format time display
        const mins = Math.floor(Game.elapsedSeconds / 60).toString().padStart(2, '0');
        const secs = (Game.elapsedSeconds % 60).toString().padStart(2, '0');
        DOM.timerText.textContent = `${mins}:${secs}`;

        // Dim stars as thresholds expire
        if (Game.starsCount === 3 && Game.elapsedSeconds >= spec.stars[3]) {
            Game.starsCount = 2;
            DOM.stars[2].classList.add('fade');
            DOM.stars[2].classList.remove('active');
            Audio.playError(); // brief indicator
        } else if (Game.starsCount === 2 && Game.elapsedSeconds >= spec.stars[2]) {
            Game.starsCount = 1;
            DOM.stars[1].classList.add('fade');
            DOM.stars[1].classList.remove('active');
            Audio.playError();
        }
    }, 1000);
}

function stopTimer() {
    if (Game.timerInterval) {
        clearInterval(Game.timerInterval);
        Game.timerInterval = null;
    }
}

// ==========================================================================
// TUTORIAL PROCESS ENGINE
// ==========================================================================
function startTutorial() {
    Game.tutorialActive = true;
    Game.tutorialStep = 0;
    DOM.tutorialOverlay.classList.add('active');
    nextTutorialStep();
}

function nextTutorialStep() {
    const textMap = translations[Game.language];
    Game.tutorialStep++;

    if (Game.tutorialStep === 1) {
        DOM.tutorialText.textContent = textMap.tut_step_1;
        DOM.tutorialNext.style.display = 'inline-flex';
        clearTutorialHighlights();
        
        // Highlight active start node
        const startDiv = DOM.boardNodes.querySelector('.start');
        if (startDiv) startDiv.classList.add('tutorial-highlight');
        
    } else if (Game.tutorialStep === 2) {
        DOM.tutorialText.textContent = textMap.tut_step_2;
        DOM.tutorialNext.style.display = 'none'; // Require operator action
        clearTutorialHighlights();
        
        // Highlight operator bar
        document.querySelector('.operator-bar').classList.add('tutorial-highlight');
        
    } else if (Game.tutorialStep === 3) {
        DOM.tutorialText.textContent = textMap.tut_step_3;
        DOM.tutorialNext.style.display = 'none'; // Require clicking the adjacent node
        clearTutorialHighlights();
        
        // Highlight the valid target neighbor nodes
        updateBoardInteraction();
        
    } else if (Game.tutorialStep === 4) {
        DOM.tutorialText.textContent = textMap.tut_step_4;
        DOM.tutorialNext.style.display = 'inline-flex';
        clearTutorialHighlights();
        
    } else {
        endTutorial();
    }
}

function clearTutorialHighlights() {
    document.querySelectorAll('.tutorial-highlight').forEach(el => {
        el.classList.remove('tutorial-highlight');
    });
}

function endTutorial() {
    Game.tutorialActive = false;
    Game.isFirstPlay = false;
    DOM.tutorialOverlay.classList.remove('active');
    clearTutorialHighlights();
    saveSettings();
    resetLevelState(); // Reset state to fresh start play
}

// ==========================================================================
// ROADMAP & THEME GRAPHICS SYSTEM
// ==========================================================================
function applyThemeForDifficulty(difficulty) {
    const container = document.querySelector('.app-container');
    if (!container) return;
    
    // Remove existing theme classes
    container.classList.remove('theme-easy', 'theme-normal', 'theme-hard', 'theme-impossible', 'theme-suicide');
    
    // Add current class
    container.classList.add(`theme-${difficulty.toLowerCase()}`);
}

function getDifficultyForLevel(levelNum) {
    for (const [key, val] of Object.entries(DIFFICULTY_TIERS)) {
        if (levelNum >= val.minLvl && levelNum <= val.maxLvl) {
            return key;
        }
    }
    return 'SUICIDE';
}

function renderRoadmap() {
    const container = DOM.roadmapScrollContainer;
    const nodesContainer = DOM.roadmapNodesContainer;
    const svgPath = DOM.roadmapSvgPath;
    
    nodesContainer.innerHTML = '';
    
    const totalLevels = 250; // Winding path displays levels 1 to 250
    const spacingY = 90; // vertical spacing
    const totalHeight = totalLevels * spacingY + 120;
    
    nodesContainer.style.height = `${totalHeight}px`;
    svgPath.style.height = `${totalHeight}px`;
    
    const rect = container.getBoundingClientRect();
    const width = rect.width || 340;
    const cx = width / 2;
    const amp = Math.min(80, width * 0.22); // sine wave amplitude
    
    // Generate coordinate list for SVG line
    let coords = [];
    let pathD = '';
    
    for (let l = 1; l <= totalLevels; l++) {
        // Position level 1 at the bottom, level 250 at the top
        const y = totalHeight - (l * spacingY) - 50;
        const x = cx + Math.sin(l * 0.72) * amp;
        coords.push({ level: l, x, y });
        
        if (l === 1) {
            pathD += `M ${x} ${y}`;
        } else {
            const prev = coords[coords.length - 2];
            const cpY = (prev.y + y) / 2;
            pathD += ` C ${prev.x} ${cpY}, ${x} ${cpY}, ${x} ${y}`;
        }
    }
    
    // Update SVG Path lines
    svgPath.innerHTML = `
        <path d="${pathD}" />
    `;
    
    // Update initial active difficulty scroll background indicators
    let activeDiff = getDifficultyForLevel(Game.currentLevel);
    container.className = `roadmap-scroll-container glass-panel bg-${activeDiff.toLowerCase()}`;
    DOM.roadmapThemeBadge.textContent = activeDiff;
    DOM.roadmapThemeBadge.className = `badge badge-${activeDiff.toLowerCase()}`;
    
    // Render Nodes
    coords.forEach(coord => {
        const l = coord.level;
        const diff = getDifficultyForLevel(l);
        const node = document.createElement('div');
        node.className = `roadmap-node ${diff.toLowerCase()}-node`;
        node.style.left = `${coord.x}px`;
        node.style.top = `${coord.y}px`;
        
        // Active node visual pulse
        if (l === Game.currentLevel) {
            node.classList.add('active-node');
        }
        
        // Locked state
        if (l > Game.maxUnlockedLevel) {
            node.classList.add('locked');
            node.innerHTML = `<span class="node-num">${l}</span>`;
        } else {
            // Stars earned display
            const starsEarned = Game.levelStars[l] || 0;
            let starsHTML = '';
            if (l <= Game.maxUnlockedLevel - 1 || starsEarned > 0) {
                starsHTML = `
                    <div class="node-stars">
                        <i class="fa-solid fa-star ${starsEarned >= 1 ? 'filled' : ''}"></i>
                        <i class="fa-solid fa-star ${starsEarned >= 2 ? 'filled' : ''}"></i>
                        <i class="fa-solid fa-star ${starsEarned >= 3 ? 'filled' : ''}"></i>
                    </div>
                `;
            }
            node.innerHTML = `
                <span class="node-num">${l}</span>
                ${starsHTML}
            `;
            
            // Start level click binding
            node.addEventListener('click', () => {
                Audio.playClick();
                Game.currentLevel = l;
                showScreen('game-screen');
                startGame();
            });
        }
        
        nodesContainer.appendChild(node);
    });
    
    // Automatically center roadmap display on current level node
    const activeCoord = coords.find(c => c.level === Game.currentLevel);
    if (activeCoord) {
        setTimeout(() => {
            container.scrollTop = activeCoord.y - container.clientHeight / 2;
        }, 50);
    }
    
    // Dynamic scroll themes and badge indicator changes on scroll
    container.onscroll = () => {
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
        
        const scrollDiff = getDifficultyForLevel(closest.level);
        DOM.roadmapThemeBadge.textContent = scrollDiff;
        DOM.roadmapThemeBadge.className = `badge badge-${scrollDiff.toLowerCase()}`;
        
        // Blend bg class
        container.className = `roadmap-scroll-container glass-panel bg-${scrollDiff.toLowerCase()}`;
    };
}

// ==========================================================================
// STAR ECONOMY & GRAPH BACKTRACKING SOLVER SYSTEM
// ==========================================================================
function updateStarsHUD() {
    const startStarsEl = document.getElementById('start-total-stars');
    const gameStarsEl = document.getElementById('game-total-stars');
    if (startStarsEl) {
        startStarsEl.textContent = Game.totalStars;
    }
    if (gameStarsEl) {
        gameStarsEl.textContent = Game.totalStars;
    }
    
    // Update hint button tooltip title and disabled class if stars are insufficient
    if (DOM.btnHint) {
        DOM.btnHint.title = Game.language === 'tr' ? 
            `İpucu Al (${HINT_COST} Yıldız)` : 
            `Get Hint (${HINT_COST} Stars)`;
            
        if (Game.totalStars < HINT_COST) {
            DOM.btnHint.classList.add('disabled');
        } else {
            DOM.btnHint.classList.remove('disabled');
        }
    }
}

function findSolutionPath(startNodeId, startVal, initialVisited) {
    // Breadth-First Search (BFS) to guarantee the shortest path to targetValue
    // Each state stores: { nodeId, val, visited: Set, path: Array }
    let queue = [{
        nodeId: startNodeId,
        val: startVal,
        visited: new Set(initialVisited),
        path: []
    }];
    
    // Restrict search depth to remaining moves to avoid invalid recommendations
    const maxDepth = Game.movesLeft;
    
    while (queue.length > 0) {
        let curr = queue.shift();
        
        if (curr.val === Game.targetValue) {
            return curr.path;
        }
        
        if (curr.path.length >= maxDepth) {
            continue;
        }
        
        // Find unvisited adjacent nodes
        const neighbors = Game.connections.filter(c => c.from === curr.nodeId || c.to === curr.nodeId)
            .map(c => c.from === curr.nodeId ? c.to : c.from)
            .filter(nid => !curr.visited.has(nid));
            
        for (const nextId of neighbors) {
            const nextNode = Game.grid.find(n => n.id === nextId);
            if (!nextNode) continue;
            const operand = nextNode.val;
            
            // Try all standard arithmetic operators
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
                    let nextVisited = new Set(curr.visited);
                    nextVisited.add(nextId);
                    
                    let nextPath = curr.path.concat([{ nodeId: nextId, op, val: operand }]);
                    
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
    
    return null; // Unsolvable from this state within remaining moves
}

function purchaseAndShowHint() {
    if (Game.totalStars < HINT_COST) {
        Audio.playError();
        DOM.hintText.innerHTML = Game.language === 'tr' ? 
            `Yetersiz Yıldız! İpucu almak için en az ${HINT_COST} yıldıza ihtiyacınız var.` :
            `Insufficient Stars! You need at least ${HINT_COST} stars to purchase a hint.`;
        DOM.hintToast.classList.add('active');
        return;
    }
    
    // Find next move using solver from current active state
    const solution = findSolutionPath(Game.activeNodeId, Game.currentValue, new Set(Game.visited));
    
    if (solution && solution.length > 0) {
        // Purchase cost deducted
        Game.totalStars -= HINT_COST;
        saveSettings();
        updateStarsHUD();
        Audio.playSuccess();
        
        const nextMove = solution[0];
        
        // Structure localized guidance text
        let hintMsg = '';
        if (Game.language === 'tr') {
            let opWord = nextMove.op === '+' ? 'toplama' : 
                          nextMove.op === '-' ? 'çıkarma' : 
                          nextMove.op === '*' ? 'çarpma' : 'bölme';
            hintMsg = `İpucu: Komşu petekteki <strong>[${nextMove.val}]</strong> sayısını seçip <strong>${opWord} (${nextMove.op})</strong> işlemini uygulamayı deneyin!`;
        } else {
            let opWord = nextMove.op === '+' ? 'addition' : 
                          nextMove.op === '-' ? 'subtraction' : 
                          nextMove.op === '*' ? 'multiplication' : 'division';
            hintMsg = `Hint: Try selecting the number <strong>[${nextMove.val}]</strong> in the neighboring hexagon and applying the <strong>${opWord} (${nextMove.op})</strong> operation!`;
        }
        
        DOM.hintText.innerHTML = hintMsg;
        DOM.hintToast.classList.add('active');
        
        // Spark visual flashing indicator
        flashHintNode(nextMove.nodeId);
    } else {
        Audio.playError();
        // Warn without charging stars
        DOM.hintText.innerHTML = Game.language === 'tr' ?
            "Mevcut durumdan çözüme ulaşılamıyor! 'Geri Al' veya 'Sıfırla' butonunu kullanabilirsiniz." :
            "No solution path reachable from the current state! Try using 'Undo' or 'Reset'.";
        DOM.hintToast.classList.add('active');
    }
}

function flashHintNode(nodeId) {
    const nodeDiv = DOM.boardNodes.querySelector(`.hex-node[data-id="${nodeId}"]`);
    if (nodeDiv) {
        nodeDiv.classList.add('tutorial-highlight');
        setTimeout(() => {
            nodeDiv.classList.remove('tutorial-highlight');
        }, 3000);
    }
}

// ==========================================================================
// EXTENDED CORE FEATURES: MOVES, SHOP, CHALLENGE, ACHIEVEMENTS
// ==========================================================================
function getRandom() {
    if (Game.isDailyChallenge) {
        // LCG deterministic pseudorandom wrapper
        Game.dailySeed = (1103515245 * Game.dailySeed + 12345) % 2147483648;
        return Game.dailySeed / 2147483648;
    }
    return Math.random();
}

function updateMovesDisplay() {
    if (DOM.movesText) {
        DOM.movesText.textContent = `${Game.movesLeft}/${Game.maxMoves}`;
    }
}

function triggerGameOver() {
    Audio.playError();
    if (DOM.gameOverModal) {
        DOM.gameOverModal.classList.add('active');
    }
}

function startDailyChallenge() {
    const today = new Date().toDateString();
    if (Game.lastCompletedDaily === today) {
        Audio.playError();
        alert(Game.language === 'tr' ? 
            "Bugünün günlük görevini zaten tamamladınız! Yarın tekrar gelin." : 
            "You have already completed today's daily challenge! Come back tomorrow.");
        return;
    }
    
    Game.isDailyChallenge = true;
    Game.dailySeed = getDailySeed();
    showScreen('game-screen');
    startGame();
}

function getDailySeed() {
    const dateStr = new Date().toDateString();
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
        hash = dateStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
}

function openShop() {
    if (DOM.shopModal) {
        updateShopButtons();
        DOM.shopModal.classList.add('active');
    }
}

function closeShop() {
    if (DOM.shopModal) {
        DOM.shopModal.classList.remove('active');
    }
}

function updateShopButtons() {
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
        const theme = btn.getAttribute('data-theme-btn');
        if (Game.activeThemeStyle === theme) {
            btn.className = "btn btn-secondary btn-shop";
            btn.textContent = Game.language === 'tr' ? "Aktif" : "Equipped";
            btn.disabled = true;
            btn.style.pointerEvents = 'none';
        } else if (Game.unlockedThemes.includes(theme)) {
            btn.className = "btn btn-secondary btn-shop";
            btn.textContent = Game.language === 'tr' ? "Kullan" : "Equip";
            btn.disabled = false;
            btn.style.pointerEvents = 'auto';
        } else {
            const price = theme === 'neon' ? 20 : 40;
            btn.className = "btn btn-primary btn-shop";
            btn.innerHTML = `<i class="fa-solid fa-star"></i> ${price}`;
            btn.disabled = false;
            btn.style.pointerEvents = 'auto';
        }
    });
}

function handleShopAction(themeName) {
    if (Game.unlockedThemes.includes(themeName)) {
        Game.activeThemeStyle = themeName;
        saveSettings();
        applyThemeStyle(themeName);
        updateShopButtons();
        Audio.playSuccess();
    } else {
        const cost = themeName === 'neon' ? 20 : 40;
        if (Game.totalStars >= cost) {
            Game.totalStars -= cost;
            Game.unlockedThemes.push(themeName);
            Game.activeThemeStyle = themeName;
            
            // Unlock Cosmetic Lover achievement
            if (!Game.achievements.cosmetic_lover) {
                Game.achievements.cosmetic_lover = true;
                Game.totalStars += 2;
                setTimeout(() => {
                    showAchievementToast(
                        Game.language === 'tr' ? "Kozmetik Tutkunu" : "Cosmetic Lover",
                        "+2 ⭐"
                    );
                }, 800);
            }
            
            saveSettings();
            applyThemeStyle(themeName);
            updateStarsHUD();
            updateShopButtons();
            Audio.playSuccess();
        } else {
            Audio.playError();
            alert(Game.language === 'tr' ? 
                `Yetersiz Yıldız! Bu tema için ${cost} yıldıza ihtiyacınız var.` : 
                `Insufficient Stars! You need ${cost} stars for this theme.`);
        }
    }
}

function applyThemeStyle(themeName) {
    const container = document.querySelector('.app-container');
    if (container) {
        container.classList.remove('theme-style-classic', 'theme-style-neon', 'theme-style-retro');
        container.classList.add(`theme-style-${themeName}`);
    }
}

function checkAchievements() {
    let unlockedAny = false;

    // a) First Step Achievement
    if (!Game.achievements.first_step) {
        const solvedCount = Object.keys(Game.levelStars).length;
        if (solvedCount >= 1) {
            Game.achievements.first_step = true;
            Game.totalStars += 1;
            unlockedAny = true;
            showAchievementToast(
                Game.language === 'tr' ? "İlk Adım" : "First Step",
                "+1 ⭐"
            );
        }
    }
    
    // b) Genius Achievement
    if (!Game.achievements.genius) {
        if (Game.perfectClearsCount >= 5) {
            Game.achievements.genius = true;
            Game.totalStars += 5;
            unlockedAny = true;
            showAchievementToast(
                Game.language === 'tr' ? "Dahi" : "Genius",
                "+5 ⭐"
            );
        }
    }

    // c) Speed Solver Achievement
    if (!Game.achievements.speed_solver) {
        if (Game.starsCount === 3 && Game.history.length > 0) {
            Game.achievements.speed_solver = true;
            Game.totalStars += 2;
            unlockedAny = true;
            showAchievementToast(
                Game.language === 'tr' ? "Işık Hızı" : "Speed Solver",
                "+2 ⭐"
            );
        }
    }

    // d) Persistent Achievement
    if (!Game.achievements.persistent) {
        if (Game.undoCount >= 3) {
            Game.achievements.persistent = true;
            Game.totalStars += 1;
            unlockedAny = true;
            showAchievementToast(
                Game.language === 'tr' ? "Pes Etmeyen" : "Persistent",
                "+1 ⭐"
            );
        }
    }

    // e) God Mode Achievement
    if (!Game.achievements.god_mode) {
        if (Game.currentLevel >= 50) {
            Game.achievements.god_mode = true;
            Game.totalStars += 10;
            unlockedAny = true;
            showAchievementToast(
                Game.language === 'tr' ? "Efsane" : "God Mode",
                "+10 ⭐"
            );
        }
    }

    if (unlockedAny) {
        saveSettings();
        updateStarsHUD();
    }
}

function showAchievementToast(title, reward) {
    if (DOM.achievementToast && DOM.achievementDesc) {
        Audio.playSuccess();
        DOM.achievementDesc.textContent = `${title} (${reward})`;
        DOM.achievementToast.classList.add('active');
        
        setTimeout(() => {
            DOM.achievementToast.classList.remove('active');
        }, 3500);
    }
}

// Achievements Localized List
const achievementsList = {
    tr: [
        { id: 'first_step', title: 'İlk Adım', desc: 'İlk seviyeyi tamamla.', icon: 'fa-solid fa-flag', reward: '+1 ⭐' },
        { id: 'genius', title: 'Matematik Dehası', desc: '5 seviyeyi mükemmel hamle sayısıyla bitir.', icon: 'fa-solid fa-brain', reward: '+5 ⭐' },
        { id: 'cosmetic_lover', title: 'Koleksiyoncu', desc: 'Mağazadan yeni bir tema kilidini aç.', icon: 'fa-solid fa-shirt', reward: '+2 ⭐' },
        { id: 'speed_solver', title: 'Işık Hızı', desc: 'Zaman sınırları içinde 3 yıldızlı bir seviye tamamla.', icon: 'fa-solid fa-bolt', reward: '+2 ⭐' },
        { id: 'persistent', title: 'Pes Etmeyen', desc: 'Tek bir seviyede Geri Al butonunu 3 kez kullan.', icon: 'fa-solid fa-redo', reward: '+1 ⭐' },
        { id: 'god_mode', title: 'Efsane', desc: 'Seviye 50\'ye ulaş.', icon: 'fa-solid fa-crown', reward: '+10 ⭐' }
    ],
    en: [
        { id: 'first_step', title: 'First Step', desc: 'Complete the first level.', icon: 'fa-solid fa-flag', reward: '+1 ⭐' },
        { id: 'genius', title: 'Math Genius', desc: 'Perfect clear 5 levels within move limits.', icon: 'fa-solid fa-brain', reward: '+5 ⭐' },
        { id: 'cosmetic_lover', title: 'Cosmetic Lover', desc: 'Unlock a theme from the shop.', icon: 'fa-solid fa-shirt', reward: '+2 ⭐' },
        { id: 'speed_solver', title: 'Speed Solver', desc: 'Complete a level with 3 stars.', icon: 'fa-solid fa-bolt', reward: '+2 ⭐' },
        { id: 'persistent', title: 'Persistent', desc: 'Use Undo 3 times in a single level.', icon: 'fa-solid fa-redo', reward: '+1 ⭐' },
        { id: 'god_mode', title: 'God Mode', desc: 'Reach Level 50.', icon: 'fa-solid fa-crown', reward: '+10 ⭐' }
    ]
};

function openAchievements() {
    if (DOM.achievementsModal) {
        try {
            populateAchievements();
        } catch (e) {
            console.error("Failed to populate achievements:", e);
        }
        DOM.achievementsModal.classList.add('active');
    }
}

function closeAchievements() {
    if (DOM.achievementsModal) {
        DOM.achievementsModal.classList.remove('active');
    }
}

function populateAchievements() {
    const container = DOM.achievementsContainer || document.getElementById('achievements-container');
    if (!container) return;
    const list = achievementsList[Game.language] || achievementsList['tr'];
    let html = '';
    list.forEach(ach => {
        const isUnlocked = Game.achievements && Game.achievements[ach.id] === true;
        const statusText = isUnlocked ? 
            (Game.language === 'tr' ? 'Açıldı' : 'Unlocked') : 
            (Game.language === 'tr' ? 'Kilitli' : 'Locked');
        const badgeClass = isUnlocked ? 'badge-unlocked' : 'badge-locked';
        const unlockedClass = isUnlocked ? 'unlocked' : 'locked';
        const iconClass = isUnlocked ? ach.icon : 'fa-solid fa-lock';
        
        html += `
            <div class="achievement-item ${unlockedClass}">
                <div class="achievement-icon">
                    <i class="${iconClass}"></i>
                </div>
                <div class="achievement-info">
                    <h3>${ach.title}</h3>
                    <p>${ach.desc}</p>
                </div>
                <div class="achievement-status">
                    <span class="achievement-reward">${ach.reward}</span>
                    <span class="achievement-badge ${badgeClass}">${statusText}</span>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

