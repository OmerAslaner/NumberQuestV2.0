import React, { useState, useEffect } from 'react';

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 4;
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#070913] text-white relative overflow-hidden pb-12">
      {/* Background neon glows */}
      <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] rounded-full bg-[#00f2fe] blur-[120px] opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[300px] h-[300px] rounded-full bg-[#9b51e0] blur-[120px] opacity-30 pointer-events-none"></div>

      {/* Center Brand Content */}
      <div className="flex flex-col items-center z-10 p-6 text-center">
        {/* Custom App Icon with spacious gap to title */}
        <div 
          className="mb-12 flex h-28 w-28 items-center justify-center rounded-3xl border border-[#00f2fe]/40 bg-white/5 backdrop-blur-md p-2.5"
          style={{ boxShadow: "0 0 30px rgba(0,242,254,0.4)" }}
        >
          <img 
            src="/icon.png" 
            alt="Number Quest Icon" 
            className="w-full h-full rounded-2xl object-contain"
          />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold tracking-wider mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          Number <span className="bg-gradient-to-r from-[#00f2fe] to-[#9b51e0] bg-clip-text text-transparent">Quest</span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm text-slate-400 font-medium tracking-wide">
          Sayıların Dünyasında Bir Macera
        </p>
      </div>

      {/* Loading Progress Bar at the Bottom of the Screen */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center w-72">
        <div className="flex justify-between w-full text-xs font-semibold tracking-wider text-slate-400 mb-2">
          <span className="animate-pulse">YÜKLENİYOR...</span>
          <span>%{progress}</span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full border border-white/10 overflow-hidden relative shadow-[0_0_12px_rgba(0,242,254,0.4)]">
          <div 
            className="h-full bg-gradient-to-r from-[#00f2fe] to-[#9b51e0] rounded-full"
            style={{ width: `${progress}%`, transition: "width 0.1s ease-out" }}
          />
        </div>
      </div>

      {/* Decorative tiny particles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
    </div>
  );
}
