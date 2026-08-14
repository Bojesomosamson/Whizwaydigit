import React, { useState, useEffect } from 'react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Check if preloader was already shown in this session
    const hasPreloaded = sessionStorage.getItem('whizway_preloader_shown');
    if (hasPreloaded) {
      setLoading(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFadeOut(true);
          setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem('whizway_preloader_shown', 'true');
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-slate-950 text-white flex flex-col items-center justify-center p-6 select-none transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center space-y-6 max-w-sm mx-auto">
        {/* Clean Typography Branding */}
        <div className="flex flex-col items-center select-none py-2">
          <span className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-none animate-pulse">
            WhizwayDigit
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] text-cyan-400 font-extrabold tracking-[0.25em] uppercase leading-none mt-2">
            BY SAMSON B
          </span>
        </div>

        {/* Loading Progress Line */}
        <div className="w-48 sm:w-56 space-y-2">
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-brand-primary via-blue-400 to-brand-accent rounded-full transition-all duration-150 ease-out shadow-[0_0_12px_rgba(13,110,253,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 font-semibold">
            <span>LOADING ASSETS</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
