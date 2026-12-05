import Image from 'next/image';
import { instructors } from '@/data/lumiData';

export default function InstructorsSection() {
  return (
    <section
      id="giao-vien"
      className="py-14 sm:py-24 px-4 sm:px-0 bg-surface-variant/35 sm:bg-surface-container-low relative overflow-hidden"
      data-aos=""
    >
      <div className="max-w-6xl mx-auto sm:px-8">
        {/* Centered Editorial Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant/40 sm:border-outline-variant/30 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="font-mono sm:font-body text-xs sm:text-body-md uppercase sm:normal-case tracking-widest sm:tracking-normal font-medium text-on-surface-variant sm:text-primary">
              03 · Đội ngũ có bằng cấp
            </span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-primary leading-tight tracking-tight text-balance">
            Đội ngũ giáo viên{' '}
            <span className="italic text-secondary sm:px-2 sm:py-0.5 sm:rounded-full sm:bg-secondary-container/25">
              tận tâm &amp; chuyên nghiệp
            </span>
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

        {/* 4-cornered organic blob clipPaths for instructors */}
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            <clipPath id="teacher-blob-1" clipPathUnits="objectBoundingBox">
              <path d="M 0.14,0.18 C 0.30,0.03 0.72,0.02 0.87,0.16 C 0.99,0.29 0.98,0.72 0.84,0.86 C 0.70,0.99 0.28,0.98 0.15,0.85 C 0.02,0.71 0.01,0.32 0.14,0.18 Z" />
            </clipPath>
            <clipPath id="teacher-blob-2" clipPathUnits="objectBoundingBox">
              <path d="M 0.16,0.15 C 0.34,0.02 0.74,0.04 0.88,0.19 C 0.99,0.33 0.97,0.70 0.83,0.85 C 0.68,0.99 0.30,0.97 0.16,0.83 C 0.02,0.68 0.03,0.29 0.16,0.15 Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="flex flex-col md:flex-row items-start justify-center gap-10 md:gap-12 lg:gap-16">
          {instructors.map((instructor, index) => (
            <div key={instructor.id} className="contents">
              {index === 1 && (
                <div className="hidden md:block w-px h-80 bg-outline-variant/60 self-center" aria-hidden="true" />
              )}
              <div className="w-full md:w-5/12 flex flex-col items-center text-center space-y-5 sm:space-y-6">
                <div className="relative teacher-blob-stage flex items-center justify-center">
                  <div className={`absolute inset-2 ${instructor.puddleBgClass} pointer-events-none`} />
                  <div
                    className={`relative w-full h-full ${instructor.clipClass} overflow-hidden shadow-xl bg-surface-container-lowest`}
                  >
                    <Image
                      src={instructor.src}
                      alt={instructor.alt}
                      width={instructor.width}
                      height={instructor.height}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 640px) 420px, 280px"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="space-y-2 sm:space-y-2.5 max-w-sm px-2 sm:px-0">
                  <h3 className="font-display text-2xl sm:text-headline-md font-semibold sm:font-normal text-primary sm:text-on-surface">
                    {instructor.name}
                  </h3>
                  <p className="font-display sm:font-body italic sm:not-italic text-base sm:text-body-md text-on-surface sm:text-on-surface-variant leading-relaxed">
                    {instructor.quote}
                  </p>
                  <p className={`text-xs sm:text-label-md italic ${instructor.certColorClass}`}>
                    {instructor.certificate}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
