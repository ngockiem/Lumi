'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  heroDesktopQuadrants,
  heroMobilePanels,
  heroRotatorLines,
  siteInfo,
} from '@/data/lumiData';

export default function HeroSection() {
  const [rotatorIndex, setRotatorIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const extendedLines = [...heroRotatorLines, heroRotatorLines[0]];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setRotatorIndex((prev) => prev + 1);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const handleTransitionEnd = () => {
    if (rotatorIndex >= heroRotatorLines.length) {
      setIsTransitioning(false);
      setRotatorIndex(0);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden">
        {/* Hidden SVG clipPaths: Desktop 4-blob + Mobile 2-panel wavy seams */}
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            <clipPath id="hero-blob-1" clipPathUnits="objectBoundingBox">
              <path d="M 0,0 L 0.478,0 C 0.538,0.18 0.398,0.34 0.478,0.497 C 0.28,0.547 0.14,0.437 0,0.487 Z" />
            </clipPath>
            <clipPath id="hero-blob-2" clipPathUnits="objectBoundingBox">
              <path d="M 0.481,0 L 1,0 L 1,0.507 C 0.84,0.457 0.66,0.577 0.481,0.497 C 0.401,0.34 0.541,0.18 0.481,0 Z" />
            </clipPath>
            <clipPath id="hero-blob-3" clipPathUnits="objectBoundingBox">
              <path d="M 0,0.492 C 0.14,0.442 0.28,0.552 0.478,0.502 C 0.558,0.68 0.438,0.84 0.498,1 L 0,1 Z" />
            </clipPath>
            <clipPath id="hero-blob-4" clipPathUnits="objectBoundingBox">
              <path d="M 0.481,0.502 C 0.66,0.582 0.84,0.462 1,0.512 L 1,1 L 0.501,1 C 0.441,0.84 0.561,0.68 0.481,0.502 Z" />
            </clipPath>

            <clipPath id="mobile-hero-blob-1" clipPathUnits="objectBoundingBox">
              <path d="M 0,0 L 1,0 L 1,0.48 C 0.72,0.55 0.32,0.41 0,0.49 Z" />
            </clipPath>
            <clipPath id="mobile-hero-blob-2" clipPathUnits="objectBoundingBox">
              <path d="M 0,0.504 C 0.32,0.424 0.72,0.564 1,0.494 L 1,1 L 0,1 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Mobile 2-Panel Wavy Hero */}
        <div className="relative w-full hero-mobile-stage overflow-hidden md:hidden">
          {heroMobilePanels.map((panel) => (
            <div
              key={panel.id}
              className={`absolute inset-0 ${panel.clipClass} ${panel.wrapClass} overflow-hidden`}
            >
              <Image
                src={panel.src}
                alt={panel.alt}
                width={panel.width}
                height={panel.height}
                priority
                fetchPriority="high"
                sizes="100vw"
                className={panel.imgClass}
              />
            </div>
          ))}
        </div>

        {/* Desktop 4-Blob Wavy Hero */}
        <div className="relative w-full hero-full-stage overflow-hidden hidden md:block">
          {heroDesktopQuadrants.map((quad) => (
            <div
              key={quad.id}
              className={`absolute inset-0 ${quad.clipClass} ${quad.wrapClass} overflow-hidden`}
            >
              <Image
                src={quad.src}
                alt={quad.alt}
                width={quad.width}
                height={quad.height}
                priority
                fetchPriority="high"
                sizes="(min-width: 768px) 60vw, 100vw"
                className={quad.imgClass}
              />
            </div>
          ))}
        </div>

        {/* Bottom Flowing Wave */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-full h-12 sm:h-16 md:h-20 z-20 overflow-hidden"
          aria-hidden="true"
        >
          <svg className="hero-wave-track h-full block" viewBox="0 0 2880 96" preserveAspectRatio="none">
            <path
              className="text-surface"
              fill="currentColor"
              d="M 0,48 C 240,12 480,12 720,48 C 960,84 1200,84 1440,48 C 1680,12 1920,12 2160,48 C 2400,84 2640,84 2880,48 L 2880,96 L 0,96 Z"
            />
            <path
              className="text-surface-variant/45"
              fill="currentColor"
              d="M 0,48 C 240,12 480,12 720,48 C 960,84 1200,84 1440,48 C 1680,12 1920,12 2160,48 C 2400,84 2640,84 2880,48 L 2880,96 L 0,96 Z"
            />
          </svg>
        </div>
      </section>

      {/* STRADDLING BRIDGE CARD */}
      <div className="relative z-30 -mt-12 -mb-12 md:-mt-16 md:-mb-16 px-4 sm:px-5">
        <div className="hero-center-card max-w-5xl mx-auto bg-surface/95 backdrop-blur-md rounded-pebble px-5 py-5 sm:px-10 sm:py-6 border border-surface-container-lowest flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-5 lg:gap-6">
          {/* Left: Lumi Lockup */}
          <div className="flex items-center gap-3 md:gap-3.5 shrink-0">
            <Image
              src={siteInfo.logo.src}
              alt={siteInfo.logo.alt}
              width={siteInfo.logo.width}
              height={siteInfo.logo.height}
              priority
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover mix-blend-multiply shrink-0"
            />
            <div>
              <h1 className="font-display italic text-2xl sm:text-headline-lg text-primary tracking-tight leading-none">
                {siteInfo.brandName}
              </h1>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-on-surface-variant mt-1 block">
                {siteInfo.tagline}
              </span>
            </div>
          </div>

          {/* Center: 1-line slow vertical ticker */}
          <div
            className="relative overflow-hidden hero-rotator-box w-full lg:w-auto lg:flex-1 shrink-0 flex justify-center min-w-0"
            aria-live="polite"
          >
            <div
              onTransitionEnd={handleTransitionEnd}
              className="flex flex-col items-center"
              style={{
                transform: `translateY(-${rotatorIndex * 100}%)`,
                transition: isTransitioning
                  ? 'transform 1100ms cubic-bezier(0.25, 1, 0.35, 1)'
                  : 'none',
                height: '100%',
              }}
            >
              {extendedLines.map((line, idx) => (
                <p
                  key={`${line.text}-${idx}`}
                  aria-hidden={idx === extendedLines.length - 1 ? true : undefined}
                  className={`hero-rotator-line shrink-0 font-display italic whitespace-nowrap ${line.colorClass}`}
                >
                  {line.text}
                </p>
              ))}
            </div>
          </div>

          {/* Right: 2 Equal Botanical Buttons */}
          <div className="grid grid-cols-2 md:flex items-center justify-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="#dat-lich"
              className="btn-lumi-hover relative overflow-hidden md:w-36 py-2.5 md:py-3 inline-flex items-center justify-center rounded-full bg-primary text-on-primary text-sm md:text-body-md font-medium hover:bg-primary-container transition-all shadow-md"
            >
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
                viewBox="0 0 180 56"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <path d="M-6,46 C18,32 34,12 58,6 C46,24 28,40 4,54 Z" fill="#96D2C2" />
                <ellipse cx="22" cy="18" rx="9" ry="4" transform="rotate(-28 22 18)" fill="#ACE9D8" />
                <ellipse cx="42" cy="12" rx="7" ry="3.5" transform="rotate(-15 42 12)" fill="#FC9174" />
                <path d="M135,54 C150,36 164,18 186,10 L186,28 C168,36 154,48 144,58 Z" fill="#96D2C2" />
                <circle cx="152" cy="18" r="5" fill="#FC9174" />
                <ellipse cx="166" cy="36" rx="8" ry="3.5" transform="rotate(24 166 36)" fill="#ACE9D8" />
              </svg>
              <span className="relative z-10">Ghé Lumi</span>
            </a>

            <a
              href="#khoa-hoc"
              className="btn-lumi-hover relative overflow-hidden md:w-36 py-2.5 md:py-3 inline-flex items-center justify-center rounded-full bg-surface-variant text-primary border border-outline-variant text-sm md:text-body-md font-medium hover:bg-surface-container-high transition-all shadow-sm"
            >
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
                viewBox="0 0 180 56"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <path d="M-4,12 C18,22 32,38 52,54 C32,48 14,34 -4,24 Z" fill="#2F6B5E" />
                <ellipse cx="28" cy="14" rx="8" ry="3.5" transform="rotate(22 28 14)" fill="#2F6B5E" />
                <circle cx="18" cy="38" r="4.5" fill="#E07A5F" />
                <path d="M132,4 C148,18 164,34 184,44 L184,26 C166,18 152,8 142,-2 Z" fill="#2F6B5E" />
                <ellipse cx="156" cy="40" rx="8" ry="3.5" transform="rotate(-24 156 40)" fill="#2F6B5E" />
                <circle cx="166" cy="16" r="4.5" fill="#E07A5F" />
              </svg>
              <span className="relative z-10">Khóa học</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
