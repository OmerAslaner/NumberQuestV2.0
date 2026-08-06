export type Difficulty = 'EASY' | 'NORMAL' | 'HARD' | 'IMPOSSIBLE' | 'SUICIDE';

export interface DifficultySpec {
  minLvl: number;
  maxLvl: number;
  size: number;
  pathLen: number;
  badgeClass: string;
  stars: {
    3: number;
    2: number;
  };
}

export const DIFFICULTY_TIERS: Record<Difficulty, DifficultySpec> = {
  EASY: { minLvl: 1, maxLvl: 50, size: 7, pathLen: 2, badgeClass: 'badge-easy', stars: { 3: 20, 2: 45 } },
  NORMAL: { minLvl: 51, maxLvl: 100, size: 10, pathLen: 3, badgeClass: 'badge-normal', stars: { 3: 45, 2: 120 } },
  HARD: { minLvl: 101, maxLvl: 150, size: 12, pathLen: 4, badgeClass: 'badge-hard', stars: { 3: 90, 2: 240 } },
  IMPOSSIBLE: { minLvl: 151, maxLvl: 200, size: 15, pathLen: 5, badgeClass: 'badge-impossible', stars: { 3: 180, 2: 480 } },
  SUICIDE: { minLvl: 201, maxLvl: 999, size: 19, pathLen: 6, badgeClass: 'badge-suicide', stars: { 3: 300, 2: 900 } },
};

export interface HexNode {
  id: number;
  q: number;
  r: number;
  val: number;
  x: number;
  y: number;
}

export interface Connection {
  from: number;
  to: number;
}

export interface PuzzleDifficultyMetrics {
  totalRating: number;
  minSteps: number;
  gridSize: number;
  targetValue: number;
  operatorsUsed: string[];
}

export interface PuzzleData {
  grid: HexNode[];
  connections: Connection[];
  startNodeId: number;
  targetValue: number;
  difficultyRating?: number;
  metrics?: PuzzleDifficultyMetrics;
}

export interface HistoryItem {
  nodeId: number;
  value: number;
  operator: string;
}

export interface ShopTheme {
  id: string;
  name: string;
  price: number;
  descTr: string;
  descEn: string;
}

export const SHOP_THEMES: ShopTheme[] = [
  { id: 'classic', name: 'Classic Neon', price: 0, descTr: 'Varsayılan koyu mavi/siber tema.', descEn: 'Default dark blue/cyber theme.' },
  { id: 'neon', name: 'Neon Cyberpunk', price: 50, descTr: 'Canlı pembe ve parlak sarı renkler.', descEn: 'Vibrant pink and bright yellow colors.' },
  { id: 'retro', name: 'Retro Arcade', price: 100, descTr: 'Piksel hissi veren yeşil CRT teması.', descEn: 'Green CRT theme with pixel vibe.' },
];

export type AchievementCategory = 'GENERAL' | 'EASY' | 'NORMAL' | 'HARD' | 'EXPERT' | 'SPECIAL';

export interface Achievement {
  id: string;
  category: AchievementCategory;
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
  icon: string;
  reward: string;
  rewardStars: number;
}

export const ACHIEVEMENTS_LIST: Achievement[] = [
  // A. GENEL VE İLERLEME (5 Başarım)
  { id: 'rookie', category: 'GENERAL', titleTr: 'Acemi', titleEn: 'Rookie', descTr: '1. Seviyeyi tamamla.', descEn: 'Complete Level 1.', icon: 'fa-flag', reward: '+1 ⭐', rewardStars: 1 },
  { id: 'traveler', category: 'GENERAL', titleTr: 'Yolcu', titleEn: 'Traveler', descTr: '10. Seviyeye ulaş.', descEn: 'Reach Level 10.', icon: 'fa-route', reward: '+2 ⭐', rewardStars: 2 },
  { id: 'halfway', category: 'GENERAL', titleTr: 'Yarı Yol', titleEn: 'Halfway', descTr: '50. Seviyeye ulaş.', descEn: 'Reach Level 50.', icon: 'fa-map-pin', reward: '+5 ⭐', rewardStars: 5 },
  { id: 'adventurer', category: 'GENERAL', titleTr: 'Maceracı', titleEn: 'Adventurer', descTr: '100. Seviyeye ulaş.', descEn: 'Reach Level 100.', icon: 'fa-compass', reward: '+10 ⭐', rewardStars: 10 },
  { id: 'top_50', category: 'GENERAL', titleTr: 'Zirvedekiler', titleEn: 'Top 50', descTr: 'Liderlik Tablosunda ilk 50\'ye gir.', descEn: 'Enter the top 50 on the Scoreboard.', icon: 'fa-trophy', reward: '+15 ⭐', rewardStars: 15 },

  // B. KOLAY (EASY) KADEMESİ (4 Başarım)
  { id: 'easy_5', category: 'EASY', titleTr: 'Isınma Turu', titleEn: 'Warm-up', descTr: 'Kolay kademede 5 bölüm bitir.', descEn: 'Complete 5 levels in Easy difficulty.', icon: 'fa-face-smile', reward: '+2 ⭐', rewardStars: 2 },
  { id: 'easy_speed', category: 'EASY', titleTr: 'Kolay Av', titleEn: 'Easy Prey', descTr: 'Kolay kademede bir bölümü 5 saniyenin altında çöz.', descEn: 'Solve an Easy level in under 5 seconds.', icon: 'fa-stopwatch', reward: '+2 ⭐', rewardStars: 2 },
  { id: 'easy_clean_5', category: 'EASY', titleTr: 'Temiz Başlangıç', titleEn: 'Clean Start', descTr: "Kolay kademedeki ilk 5 bölümü hiç 'Undo/Reset' kullanmadan çöz.", descEn: "Solve the first 5 Easy levels without using Undo or Reset.", icon: 'fa-sparkles', reward: '+3 ⭐', rewardStars: 3 },
  { id: 'easy_master', category: 'EASY', titleTr: 'Kolay Ustası', titleEn: 'Easy Master', descTr: 'Kolay kademedeki tüm bölümleri 3 yıldız ile tamamla.', descEn: 'Complete all Easy levels (1-50) with 3 stars.', icon: 'fa-star', reward: '+5 ⭐', rewardStars: 5 },

  // C. ORTA (NORMAL) KADEMESİ (4 Başarım)
  { id: 'normal_10', category: 'NORMAL', titleTr: 'Denge', titleEn: 'Balance', descTr: 'Orta kademede 10 bölüm bitir.', descEn: 'Complete 10 levels in Normal difficulty.', icon: 'fa-scale-balanced', reward: '+3 ⭐', rewardStars: 3 },
  { id: 'normal_streak_3', category: 'NORMAL', titleTr: 'Ritim', titleEn: 'Rhythm', descTr: "Orta kademede üst üste 3 bölümü 'Perfect Clear' bitir.", descEn: "Complete 3 Normal levels in a row with 'Perfect Clear'.", icon: 'fa-bolt', reward: '+4 ⭐', rewardStars: 4 },
  { id: 'normal_no_hint_15s', category: 'NORMAL', titleTr: 'Odaklanma', titleEn: 'Focus', descTr: 'Orta kademede bir bölümü hiç ipucu kullanmadan 15 saniyede çöz.', descEn: 'Solve a Normal level without hints in 15 seconds.', icon: 'fa-eye', reward: '+4 ⭐', rewardStars: 4 },
  { id: 'normal_master', category: 'NORMAL', titleTr: 'Orta Kademeyi Sildim', titleEn: 'Normal Master', descTr: 'Normal kademedeki tüm bölümleri 3 yıldız yap.', descEn: 'Complete all Normal levels (51-100) with 3 stars.', icon: 'fa-medal', reward: '+7 ⭐', rewardStars: 7 },

  // D. ZOR (HARD) KADEMESİ (4 Başarım)
  { id: 'hard_first', category: 'HARD', titleTr: 'Meydan Okuma', titleEn: 'Challenge', descTr: 'Zor kademede ilk bölümünü bitir.', descEn: 'Complete your first level in Hard difficulty.', icon: 'fa-dumbbell', reward: '+3 ⭐', rewardStars: 3 },
  { id: 'hard_10', category: 'HARD', titleTr: 'Ağır Sıklet', titleEn: 'Heavyweight', descTr: 'Zor kademede 10 bölüm tamamla.', descEn: 'Complete 10 levels in Hard difficulty.', icon: 'fa-shield', reward: '+6 ⭐', rewardStars: 6 },
  { id: 'hard_last_move', category: 'HARD', titleTr: 'Çelik Gibi Zihin', titleEn: 'Mind of Steel', descTr: 'Zor kademede bir bölümü son hamle hakkınla çöz.', descEn: 'Solve a Hard level on your very last move.', icon: 'fa-brain', reward: '+5 ⭐', rewardStars: 5 },
  { id: 'hard_master_2stars', category: 'HARD', titleTr: 'Zor Bükücü', titleEn: 'Hard Bender', descTr: 'Zor kademedeki tüm bölümleri en az 2 yıldızla bitir.', descEn: 'Complete all Hard levels (101-150) with at least 2 stars.', icon: 'fa-crown', reward: '+10 ⭐', rewardStars: 10 },

  // E. İMKANSIZ (IMPOSSIBLE) VE ÇILGIN (SUICIDE) KADEMELERİ (4 Başarım)
  { id: 'impossible_first', category: 'EXPERT', titleTr: 'Sınırları Zorla', titleEn: 'Push Limits', descTr: 'İmkansız kademede 1 bölüm çöz.', descEn: 'Solve 1 level in Impossible difficulty.', icon: 'fa-skull', reward: '+5 ⭐', rewardStars: 5 },
  { id: 'impossible_no_hint', category: 'EXPERT', titleTr: 'Mantık Üstü', titleEn: 'Beyond Logic', descTr: 'İmkansız kademede hiç ipucu almadan bir bölüm bitir.', descEn: 'Solve an Impossible level without using any hint.', icon: 'fa-wand-magic-sparkles', reward: '+8 ⭐', rewardStars: 8 },
  { id: 'suicide_first', category: 'EXPERT', titleTr: 'Delilik', titleEn: 'Insanity', descTr: 'Çılgın (Suicide) kademede ilk bölümünü bitir.', descEn: 'Complete your first level in Suicide difficulty.', icon: 'fa-biohazard', reward: '+10 ⭐', rewardStars: 10 },
  { id: 'suicide_5', category: 'EXPERT', titleTr: 'Dahi', titleEn: 'Genius', descTr: 'Çılgın kademede 5 farklı bölüm tamamla.', descEn: 'Complete 5 different levels in Suicide difficulty.', icon: 'fa-burst', reward: '+20 ⭐', rewardStars: 20 },

  // F. EKONOMİ VE ÖZEL (4 Başarım)
  { id: 'first_hint', category: 'SPECIAL', titleTr: 'Stratejist', titleEn: 'Strategist', descTr: 'İlk kez İpucu (Hint) satın al.', descEn: 'Purchase a Hint for the first time.', icon: 'fa-lightbulb', reward: '+1 ⭐', rewardStars: 1 },
  { id: 'fashion_icon', category: 'SPECIAL', titleTr: 'Moda İkonu', titleEn: 'Fashion Icon', descTr: 'Mağazadan 2 farklı tema satın al.', descEn: 'Purchase 2 different themes from the shop.', icon: 'fa-shirt', reward: '+5 ⭐', rewardStars: 5 },
  { id: 'daily_streak_3', category: 'SPECIAL', titleTr: 'Günlük Takipçi', titleEn: 'Daily Follower', descTr: '3 Günlük Meydan Okuma bulmacasını çöz.', descEn: 'Solve 3 Daily Challenge puzzles.', icon: 'fa-calendar-days', reward: '+8 ⭐', rewardStars: 8 },
  { id: 'reset_5_win', category: 'SPECIAL', titleTr: 'Azimli', titleEn: 'Persistent', descTr: "Bir bölümde 5 kez 'Reset' yapıp yine de o bölümü bitir.", descEn: "Reset a level 5 times and still complete it.", icon: 'fa-arrow-rotate-left', reward: '+3 ⭐', rewardStars: 3 }
];

export interface GameSettingsData {
  level: number;
  maxUnlockedLevel: number;
  levelStars: Record<number, number>;
  totalStars: number;
  bestTimes: Record<number, number>;
  language: 'tr' | 'en';
  theme: 'light' | 'dark';
  bgmVolume: number;
  sfxVolume: number;
  isFirstPlay: boolean;
  perfectClearsCount: number;
  activeThemeStyle: string;
  unlockedThemes: string[];
  achievements: Record<string, boolean>;
  lastCompletedDaily: string;
  // Extended Achievement Tracking
  easyCleanCount: number;
  normalPerfectStreak: number;
  dailyCount: number;
  firstHintUsed: boolean;
}
