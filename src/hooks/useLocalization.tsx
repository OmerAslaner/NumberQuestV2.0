'use client';

import React, { createContext, useContext, useState } from 'react';

export const translations = {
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
    roadmap_tab: "Yol Haritası",
    themes_tab: "Temalar",
    stars_tab: "Yıldızlar",
    roadmap_title: "Yol Haritası",
    themes_title: "Zorluk Temaları",
    stars_title: "Yıldız Limitleri",
    stars_intro: "3 Yıldız kazanmak için her zorluk seviyesinin zaman sınırları:",
    stars_footer: "Zorluk arttıkça, 3 yıldız kazanmak için tanınan süre logaritmik olarak genişler.",
    theme_easy_desc: "Yeşil ve pastel tonlar. Doğa sesleri ve basit bulmacalar.",
    theme_normal_desc: "Mavi ve gümüş tonları. Odaklanmış teknolojik atmosfer.",
    theme_hard_desc: "Mor ve neon renkler. Hızlı ritimli müzikler ve siberpunk tasarım.",
    theme_impossible_desc: "Turuncu ve koyu altın. Yoğun stres ve volkanik magma teması.",
    theme_suicide_desc: "Kan kırmızısı ve kömür karası. Kaotik ve distopik uzay boşluğu.",
    achievements_tab: "Başarımlar",
    achievements_title: "Başarımlar",
    daily_tab: "Günlük Görev",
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
    close: "Kapat",
    equip: "Kullan",
    equipped: "Aktif",
    daily_already_completed: "Bugünün günlük görevini zaten tamamladınız! Yarın tekrar gelin.",
    insufficient_stars: "Yetersiz Yıldız!",
    insufficient_stars_hint_desc: (cost: number) => `İpucu almak için en az ${cost} yıldıza ihtiyacınız var.`,
    insufficient_stars_theme_desc: (cost: number) => `Bu tema için ${cost} yıldıza ihtiyacınız var.`,
    no_solution_reachable: "Mevcut durumdan çözüme ulaşılamıyor! 'Geri Al' veya 'Sıfırla' butonunu kullanabilirsiniz.",
    hint_title: "İpucu",
    hint_desc: (val: number, opWord: string, op: string) => `Komşu petekteki <strong>[${val}]</strong> sayısını seçip <strong>${opWord} (${op})</strong> işlemini uygulamayı deneyin!`,
    win_description: "Hedef sayıya başarıyla ulaştınız!",
    daily_win_description: "Günün Sorusu Çözüldü! Büyük Ödül: +10 ⭐",
    perfect_clear: "MÜKEMMEL ÇÖZÜM!",
    perfect_bonus: "+2 ⭐ Mükemmellik Bonusu",
    achievement_toast_title: "Başarım Kazanıldı!",
    confirm_reset_progress: "İlerlemeyi sıfırlamak istediğinize emin misiniz?",
    daily_challenge_label: "Günün Sorusu",
    guest: "Misafir",
    profile: "Profil",
    sign_in: "Giriş Yap",
    profile_title: "Oyuncu Profili",
    google_sign_in: "Google ile Giriş Yap",
    guest_sign_in: "Misafir Olarak Giriş Yap",
    cloud_sync_active: "Bulut Senkronizasyonu Aktif",
    logout: "Çıkış Yap",
    syncing: "Eşitleniyor...",
    auth_desc: "İlerlemeyi buluta kaydedip cihazlar arası eşitlemek için giriş yapın.",
    scoreboard_tab: "Liderler",
    scoreboard_title: "Liderlik Tablosu",
    scoreboard_loading: "Liderler yükleniyor...",
    scoreboard_empty: "Henüz hiç lider yok.",
    username_label: "Kullanıcı Adı",
    save_username: "Kaydet",
    username_saved: "Kullanıcı adı kaydedildi!",
    username_error: "Kullanıcı adı çok uzun veya boş!",
    difficulty_easy: "Kolay",
    difficulty_normal: "Orta",
    difficulty_hard: "Zor",
    difficulty_impossible: "İmkansız",
    difficulty_suicide: "Çılgın",
    
    // Auth & System i18n
    sign_up: "Kayıt Ol",
    sign_in_email: "E-posta ile Giriş Yap",
    sign_in_google: "Google ile Giriş Yap",
    email_label: "E-posta Adresi",
    password_label: "Şifre",
    password_hint: "Şifre (Min 6 Karakter)",
    create_new_account: "Yeni Hesap Oluştur",
    recover_guest_account: "E-posta ile Hesabı Kurtar",
    save_guest_title: "Misafir Hesabını Kaydet",
    cancel: "Vazgeç",
    back: "Geri",
    email_login_tab: "E-posta Giriş",
    register_tab: "Kayıt Ol",
    save: "Kaydet",

    // Daily Challenge & Warning i18n
    daily_challenge_completed: "Günlük Görev Tamamlandı! 🎉",
    daily_warning_title: "Zihnin Dinlensin!",
    daily_warning_desc: "Bugünkü günlük matematik dozunu tamamladın! Yeni hedefler ve yıldızlar için yarın tekrar gel veya Seviye Modunda rekorlar kırmaya devam et!",
    back_to_levels: "Seviyelere Dön",

    // Reset Progress Danger Zone Modal i18n
    confirm_reset_title: "Tüm İlerleme Sıfırlansın mı?",
    confirm_reset_desc: "Bu işlem geri alınamaz! Kazandığın tüm yıldızlar, açtığın başarımlar ve geçtiğin seviyeler tamamen silinecektir. Devam etmek istediğine emin misin?",
    confirm_reset_btn: "Evet, Her Şeyi Sıfırla",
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
    close: "Close",
    equip: "Equip",
    equipped: "Equipped",
    daily_already_completed: "You have already completed today's daily challenge! Come back tomorrow.",
    insufficient_stars: "Insufficient Stars!",
    insufficient_stars_hint_desc: (cost: number) => `You need at least ${cost} stars to purchase a hint.`,
    insufficient_stars_theme_desc: (cost: number) => `You need ${cost} stars for this theme.`,
    no_solution_reachable: "No solution path reachable from the current state! Try using 'Undo' or 'Reset'.",
    hint_title: "Hint",
    hint_desc: (val: number, opWord: string, op: string) => `Try selecting the number <strong>[${val}]</strong> in the neighboring hexagon and applying the <strong>${opWord} (${op})</strong> operation!`,
    win_description: "You have successfully reached the target!",
    daily_win_description: "Daily Challenge Solved! Grand Reward: +10 ⭐",
    perfect_clear: "PERFECT SOLUTION!",
    perfect_bonus: "+2 ⭐ Perfection Bonus",
    achievement_toast_title: "Achievement Unlocked!",
    confirm_reset_progress: "Are you sure you want to reset your progress?",
    daily_challenge_label: "Daily Challenge",
    guest: "Guest",
    profile: "Profile",
    sign_in: "Sign In",
    profile_title: "Player Profile",
    google_sign_in: "Sign In with Google",
    guest_sign_in: "Sign In as Guest",
    cloud_sync_active: "Cloud Sync Active",
    logout: "Log Out",
    syncing: "Syncing...",
    auth_desc: "Sign in to save your progress to the cloud and sync across devices.",
    scoreboard_tab: "Leaderboard",
    scoreboard_title: "Leaderboard",
    scoreboard_loading: "Loading leaderboard...",
    scoreboard_empty: "No leaderboard data available.",
    username_label: "Username",
    save_username: "Save",
    username_saved: "Username saved!",
    username_error: "Username is too long or empty!",
    difficulty_easy: "Easy",
    difficulty_normal: "Normal",
    difficulty_hard: "Hard",
    difficulty_impossible: "Impossible",
    difficulty_suicide: "Suicide",

    // Auth & System i18n
    sign_up: "Sign Up",
    sign_in_email: "Sign in with Email",
    sign_in_google: "Sign in with Google",
    email_label: "Email Address",
    password_label: "Password",
    password_hint: "Password (Min 6 Chars)",
    create_new_account: "Create New Account",
    recover_guest_account: "Link Email to Guest Account",
    save_guest_title: "Save Guest Account",
    cancel: "Cancel",
    back: "Back",
    email_login_tab: "Email Login",
    register_tab: "Sign Up",
    save: "Save",

    // Daily Challenge & Warning i18n
    daily_challenge_completed: "Daily Challenge Completed! 🎉",
    daily_warning_title: "Take a Brain Break!",
    daily_warning_desc: "You've already completed your daily math dose for today! Come back tomorrow for new targets and stars, or keep beating records in Level Mode!",
    back_to_levels: "Back to Levels",

    // Reset Progress Danger Zone Modal i18n
    confirm_reset_title: "Reset All Progress?",
    confirm_reset_desc: "This action cannot be undone! All your earned stars, unlocked achievements, and completed levels will be permanently deleted. Are you sure you want to proceed?",
    confirm_reset_btn: "Yes, Reset Everything",
  }
};

type Lang = 'tr' | 'en';
type TranslationKey = keyof typeof translations.tr;

interface LocalizationContextProps {
  language: Lang;
  setLanguage: (lang: Lang) => void;
  t: (key: TranslationKey) => any;
}

const LocalizationContext = createContext<LocalizationContextProps | undefined>(undefined);

export function LocalizationProvider({
  children,
  initialLanguage = 'tr',
}: {
  children: React.ReactNode;
  initialLanguage?: Lang;
}) {
  const [language, setLanguage] = useState<Lang>(initialLanguage);

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LocalizationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LocalizationContext.Provider>
  );
}

export function useLocalization() {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
}
