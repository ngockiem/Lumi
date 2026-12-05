'use client';

import { useEffect, useRef, useState } from 'react';
import { testimonials } from '@/data/lumiData';

export default function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState(testimonials);
  const [translateX, setTranslateX] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const isSlidingRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const track = trackRef.current;
      if (!track || isSlidingRef.current) return;
      const firstCard = track.firstElementChild as HTMLElement | null;
      if (!firstCard) return;

      const stepWidth = firstCard.getBoundingClientRect().width;
      if (!stepWidth) return;

      isSlidingRef.current = true;
      setIsAnimating(true);
      setTranslateX(-stepWidth);
    }, 4200);

    return () => clearInterval(interval);
  }, []);

  const completeSlide = () => {
    if (!isSlidingRef.current) return;
    isSlidingRef.current = false;
    setIsAnimating(false);
    setTranslateX(0);
    setItems((prev) => {
      if (prev.length <= 1) return prev;
      return [...prev.slice(1), prev[0]];
    });
  };

  return (
    <section id="cam-nhan" className="py-14 sm:py-20" data-aos="">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Centered Editorial Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-surface-variant/60 sm:bg-surface-container-lowest/90 border border-outline-variant/40 sm:border-outline-variant/30 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="font-mono sm:font-body text-xs sm:text-body-md uppercase sm:normal-case tracking-widest sm:tracking-normal font-medium text-on-surface-variant sm:text-primary">
              04 · Cảm nhận học viên
            </span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-primary leading-tight tracking-tight text-balance">
            Học viên nói gì{' '}
            <span className="italic text-secondary sm:px-2 sm:py-0.5 sm:rounded-full sm:bg-secondary-container/25">
              về Lumi
            </span>
            ?
          </h2>
          <div className="pt-1 hidden sm:flex justify-center" aria-hidden="true">
            <svg className="w-64 sm:w-80 h-6" viewBox="0 0 320 24" fill="none">
              <path
                d="M 16,12 C 80,4 120,20 160,12 C 200,4 240,20 304,12"
                stroke="#2F6B5E"
                strokeWidth="1.3"
                strokeLinecap="round"
                opacity="0.6"
              />
              <ellipse cx="118" cy="12" rx="8" ry="3.2" transform="rotate(-18 118 12)" fill="#96D2C2" />
              <circle cx="160" cy="12" r="4.5" fill="#FC9174" />
              <ellipse cx="202" cy="12" rx="8" ry="3.2" transform="rotate(18 202 12)" fill="#96D2C2" />
            </svg>
          </div>
        </div>

        <div className="sm:border-t sm:border-b border-outline-variant/50 sm:py-10 overflow-hidden">
          <div
            id="testimonial-track"
            ref={trackRef}
            onTransitionEnd={(e) => {
              if (e.target === trackRef.current && e.propertyName === 'transform') {
                completeSlide();
              }
            }}
            style={{
              transform: `translate3d(${translateX}px, 0, 0)`,
              transition: isAnimating
                ? 'transform 1400ms cubic-bezier(0.25, 0.85, 0.35, 1)'
                : 'none',
            }}
            className="flex items-stretch"
          >
            {items.map((story) => (
              <blockquote
                key={story.id}
                className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-2 sm:px-6 lg:px-8 sm:border-l border-outline-variant/40 text-center sm:text-left flex flex-col justify-between space-y-3 sm:space-y-5"
              >
                <p className="font-display italic text-lg sm:text-2xl text-on-surface leading-relaxed sm:leading-snug">
                  {story.quote}
                </p>
                <footer className="text-xs sm:text-body-md text-on-surface-variant">
                  <strong className={story.authorClass}>{story.author}</strong> · {story.meta}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
