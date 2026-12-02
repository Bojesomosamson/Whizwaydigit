import React, { useState, useEffect } from 'react';
import { founderImages } from '../data/cloudinary_assets';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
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
          }, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <div
      role="status"
      aria-label="Loading WhizwayDigit portfolio"
      className={`fixed inset-0 z-[100] bg-[#02113B] text-white overflow-hidden flex flex-col items-center justify-between select-none transition-opacity duration-300 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(158, 192, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(158, 192, 255, 0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      />

      {/* Ambient Crimson & Navy Studio Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 54%, rgba(212, 38, 44, 0.24), rgba(2, 17, 59, 0.94) 66%)'
        }}
      />

      {/* Top Headline Lockup: Handwritten script + Bold WhizwayDigit Brand Display */}
      <div className="relative z-10 pt-10 sm:pt-14 px-6 text-center space-y-0.5">
        <p
          className="text-2xl sm:text-4xl text-[#D7E3FC] tracking-wide"
          style={{ fontFamily: '"Caveat", cursive, sans-serif' }}
        >
          Explore my Expertise
        </p>
        <h2
          className="font-display font-extrabold uppercase tracking-tight leading-[0.88] text-[#D4262C]"
          style={{ fontSize: 'clamp(3.15rem, 11.5vw, 6.5rem)' }}
        >
          WhizwayDigit
        </h2>
      </div>

      {/* Center Stage: Founder Cutout Inside Dashed Circular Frame */}
      <div className="relative z-10 flex-1 w-full flex items-end justify-center overflow-hidden">
        {/* Dashed Circular Ring behind Samson */}
        <div className="relative flex items-end justify-center w-[280px] h-[300px] sm:w-[340px] sm:h-[360px]">
          <div
            aria-hidden="true"
            className="absolute bottom-6 sm:bottom-8 w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] rounded-full border-2 border-dashed border-[#D4262C]/55 bg-[#041A54]/75 shadow-[0_0_55px_rgba(212,38,44,0.22)]"
          />

          {/* Founder Cutout Portrait rising cleanly above the dashed ring */}
          <img
            src={founderImages.avatar2}
            alt="Samson Bojesomo — WhizwayDigit"
            referrerPolicy="no-referrer"
            className="relative z-10 h-[285px] sm:h-[345px] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(2,17,59,0.9)]"
          />
        </div>
      </div>

      {/* Bottom Sweeping Brand Wave Overlay + Progress Bar */}
      <div className="relative z-20 w-full -mt-20 sm:-mt-24 pointer-events-none">
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-[135px] sm:h-[185px] block"
        >
          <defs>
            <linearGradient id="preloader-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E1920" />
              <stop offset="48%" stopColor="#041A54" />
              <stop offset="100%" stopColor="#D4262C" />
            </linearGradient>
            <linearGradient id="preloader-wave-rim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4262C" />
              <stop offset="50%" stopColor="#9EC0FF" />
              <stop offset="100%" stopColor="#D4262C" />
            </linearGradient>
          </defs>
          {/* Subtle top highlight wave rim */}
          <path
            d="M0,48 C240,180 490,225 760,155 C1030,85 1230,20 1440,85 L1440,240 L0,240 Z"
            fill="url(#preloader-wave-rim)"
            opacity="0.55"
          />
          {/* Main sweeping wave fill */}
          <path
            d="M0,62 C245,190 495,232 765,165 C1035,98 1235,34 1440,98 L1440,240 L0,240 Z"
            fill="url(#preloader-wave-grad)"
          />
        </svg>

        {/* Brand Label + Loading Progress Bar seated inside the wave */}
        <div className="absolute inset-x-0 bottom-5 sm:bottom-7 flex flex-col items-center justify-center gap-2 px-6">
          <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[#D7E3FC]">
            <span>Samson Bojesomo · Shopify &amp; CRO</span>
            <span className="text-white font-bold tabular-nums">{progress}%</span>
          </div>
          <div className="w-52 sm:w-64 h-1.5 bg-[#02113B]/60 border border-white/12 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-[#D4262C] via-[#FF4D54] to-white rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
