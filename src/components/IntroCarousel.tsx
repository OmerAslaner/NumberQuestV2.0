import React, { useState } from 'react';

interface Slide {
  title: string;
  description: string;
  iconClass: string;
  color: string;
  badge: string;
}

const slides: Slide[] = [
  {
    badge: 'KONSEPT',
    title: 'Sayı Bulmaca Dünyası',
    description: 'Sayıları ve işlemleri birbirine bağlayarak hedef sayıya ulaşmaya çalışın. Beyninizi geliştirecek eşsiz bir zeka macerasına adım atın!',
    iconClass: 'fa-solid fa-compass',
    color: '#00f2fe'
  },
  {
    badge: 'NASIL OYNANIR',
    title: 'İşlemleri Seç & Birleştir',
    description: 'Komşu sayı düğümlerini seçin, aralarındaki operatörü (+, -, *, /) kullanarak hedef değere yaklaşın. Her hamle sizi çözüme bir adım daha yaklaştırır.',
    iconClass: 'fa-solid fa-calculator',
    color: '#9b51e0'
  },
  {
    badge: 'ÖDÜLLER & TEMALAR',
    title: 'Yıldızlar Topla & Özelleştir',
    description: 'Bölümleri en az hamle ile en hızlı şekilde tamamlayıp 3 yıldız kazanın. Topladığınız yıldızlarla oyun içi mağazadan göz alıcı yeni temalar satın alın!',
    iconClass: 'fa-solid fa-star',
    color: '#ff007f'
  },
  {
    badge: 'MACERA BAŞLIYOR',
    title: 'Maceraya Hazır mısın?',
    description: 'Her gün yenilenen günlük görevler, kazanılmayı bekleyen başarımlar ve gittikçe zorlaşan seviyeler seni bekliyor. Zekanı kanıtlamanın tam zamanı!',
    iconClass: 'fa-solid fa-trophy',
    color: '#10b981'
  }
];

export default function IntroCarousel({ onFinish }: { onFinish: () => void }) {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < slides.length - 1) setIndex(index + 1);
    else onFinish();
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  const currentSlide = slides[index];

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[#070913] text-white p-6 relative overflow-hidden">
      {/* Background Neon Glows */}
      <div 
        className="absolute w-[350px] h-[350px] rounded-full blur-[140px] opacity-25 transition-all duration-700 pointer-events-none"
        style={{
          background: currentSlide.color,
          top: '10%',
          right: '5%'
        }}
      />
      <div 
        className="absolute w-[350px] h-[350px] rounded-full blur-[140px] opacity-20 transition-all duration-700 pointer-events-none"
        style={{
          background: slides[(index + 1) % slides.length].color,
          bottom: '10%',
          left: '5%'
        }}
      />

      <div className="w-full max-w-[420px] z-10 flex flex-col items-center">
        {/* Onboarding Glass Card */}
        <div 
          className="w-full glass-panel relative flex flex-col items-center justify-between"
          style={{
            padding: '2.5rem 1.8rem 1.8rem 1.8rem',
            borderRadius: '28px',
            minHeight: '520px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            border: '1px solid var(--border-color)'
          }}
        >
          
          {/* Badge */}
          <span 
            className="text-xs font-bold tracking-widest px-4 py-1.5 rounded-full border bg-white/5 uppercase"
            style={{ 
              borderColor: `${currentSlide.color}33`, 
              color: currentSlide.color,
              boxShadow: `0 0 10px ${currentSlide.color}15`
            }}
          >
            {currentSlide.badge}
          </span>

          {/* Slide Content Container */}
          <div className="flex-1 flex flex-col items-center justify-center my-6 w-full">
            <div className="flex flex-col items-center text-center w-full">
              {/* Visual Icon with glow background */}
              <div 
                className="mb-8 w-24 h-24 rounded-[24px] flex items-center justify-center relative border border-white/10"
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))`,
                  boxShadow: `0 0 25px ${currentSlide.color}20`
                }}
              >
                <i 
                  className={`${currentSlide.iconClass} text-5xl`}
                  style={{ 
                    color: currentSlide.color,
                    filter: `drop-shadow(0 0 12px ${currentSlide.color}66)`
                  }}
                />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold tracking-tight text-white mb-4">
                {currentSlide.title}
              </h2>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed font-medium px-2">
                {currentSlide.description}
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div 
            className="w-full flex items-center justify-between pt-6 relative min-h-[64px]"
            style={{
              borderTop: '1px solid rgba(255,255,255,0.06)',
              paddingLeft: '0.5rem',
              paddingRight: '0.5rem'
            }}
          >
            {/* Geri Button */}
            {index > 0 ? (
              <button 
                onClick={prev}
                className="btn"
                style={{
                  padding: '10px 20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)',
                  background: 'rgba(255,255,255,0.04)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  zIndex: 20
                }}
              >
                Geri
              </button>
            ) : (
              <div style={{ width: '60px' }} />
            )}

            {/* Pagination Indicators */}
            <div className="absolute left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {slides.map((_, i) => (
                <div 
                  key={i} 
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === index ? '20px' : '6px',
                    backgroundColor: i === index ? currentSlide.color : 'rgba(255,255,255,0.15)',
                    boxShadow: i === index ? `0 0 8px ${currentSlide.color}` : 'none'
                  }}
                />
              ))}
            </div>

            {/* İleri / Başla Button */}
            <button 
              onClick={next}
              className="btn"
              style={{
                padding: '10px 24px',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                borderRadius: '12px',
                background: currentSlide.color,
                boxShadow: `0 4px 18px ${currentSlide.color}55`,
                color: '#070913',
                cursor: 'pointer',
                border: 'none',
                zIndex: 20
              }}
            >
              {index === slides.length - 1 ? 'Başla' : 'İleri'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
