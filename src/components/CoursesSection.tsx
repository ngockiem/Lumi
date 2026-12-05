'use client';

import { useState } from 'react';
import Image from 'next/image';
import { courses } from '@/data/lumiData';

export default function CoursesSection() {
  const [activeKey, setActiveKey] = useState<string>(courses[0].key);
  const activeCourse = courses.find((c) => c.key === activeKey) ?? courses[0];

  return (
    <>
      <section
        id="khoa-hoc"
        className="bg-surface-variant/45 pt-24 sm:pt-32 pb-14 sm:pb-24 relative overflow-hidden"
        data-aos=""
      >
        {/* 2D Botanical Line-Art & Leaf Flourishes branching out from the straddling box */}
        <svg
          className="hidden sm:block pointer-events-none absolute top-0 left-0 w-full h-36 sm:h-44 opacity-80"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="xMidYMin slice"
          aria-hidden="true"
        >
          <path
            d="M 460,12 C 360,28 240,78 90,56 C 45,48 18,32 -10,20"
            stroke="#2F6B5E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 380,26 C 340,62 280,96 205,112"
            stroke="#9A442D"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <ellipse cx="320" cy="44" rx="16" ry="7" transform="rotate(-24 320 44)" fill="#96D2C2" opacity="0.75" />
          <ellipse cx="240" cy="64" rx="18" ry="7.5" transform="rotate(18 240 64)" fill="#2F6B5E" opacity="0.55" />
          <ellipse cx="150" cy="60" rx="14" ry="6" transform="rotate(-14 150 60)" fill="#96D2C2" opacity="0.7" />
          <circle cx="285" cy="96" r="8" fill="#FC9174" opacity="0.75" />
          <circle cx="285" cy="96" r="3" fill="#FFFFFF" opacity="0.9" />
          <circle cx="110" cy="48" r="6" fill="#E07A5F" opacity="0.65" />

          <path
            d="M 980,12 C 1085,32 1210,82 1350,52 C 1395,42 1425,26 1455,14"
            stroke="#2F6B5E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 1060,28 C 1105,66 1165,98 1245,114"
            stroke="#9A442D"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <ellipse cx="1120" cy="46" rx="16" ry="7" transform="rotate(22 1120 46)" fill="#96D2C2" opacity="0.75" />
          <ellipse cx="1205" cy="66" rx="18" ry="7.5" transform="rotate(-18 1205 66)" fill="#2F6B5E" opacity="0.55" />
          <ellipse cx="1295" cy="58" rx="14" ry="6" transform="rotate(14 1295 58)" fill="#96D2C2" opacity="0.7" />
          <circle cx="1165" cy="98" r="8" fill="#FC9174" opacity="0.75" />
          <circle cx="1165" cy="98" r="3" fill="#FFFFFF" opacity="0.9" />
          <circle cx="1340" cy="46" r="6" fill="#E07A5F" opacity="0.65" />
        </svg>

        <div className="w-full px-4 sm:px-10 lg:px-14">
          {/* Centered Editorial Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant/30 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="font-mono sm:font-body text-xs sm:text-body-md uppercase sm:normal-case tracking-widest sm:tracking-normal font-medium text-on-surface-variant sm:text-primary">
                01 · Khóa học
              </span>
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl text-primary leading-tight tracking-tight text-balance">
              Vài khóa học{' '}
              <span className="italic text-secondary sm:px-2 sm:py-0.5 sm:rounded-full sm:bg-secondary-container/25">
                vừa vặn
              </span>{' '}
              cho từng nhịp năng lượng
            </h2>
            <div className="pt-0.5 sm:pt-1 flex justify-center" aria-hidden="true">
              <svg className="w-52 sm:w-80 h-5 sm:h-6" viewBox="0 0 320 24" fill="none">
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

          {/* Stylized Pill Switcher (2x2 grid on mobile, pill row on desktop) */}
          <div className="flex justify-center sm:justify-start mb-8 sm:mb-10">
            <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap gap-2 p-2 w-full sm:w-auto rounded-3xl sm:rounded-full bg-surface-container-lowest hero-center-card border border-outline-variant/20">
              {courses.map((course) => {
                const isActive = course.key === activeCourse.key;
                return (
                  <button
                    key={course.key}
                    type="button"
                    onClick={() => setActiveKey(course.key)}
                    className={`course-tab btn-lumi-hover relative overflow-hidden px-3 sm:px-6 py-2.5 rounded-2xl sm:rounded-full text-xs sm:text-body-md font-medium transition-all ${
                      isActive
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container-lowest text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    <svg
                      className={`tab-botanical absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300 ${
                        isActive ? 'opacity-35' : 'opacity-0'
                      }`}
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
                    <span className="relative z-10">{course.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hidden 3-cornered, 5-cornered, and 4-cornered organic blob clipPaths */}
          <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
            <defs>
              <clipPath id="course-blob-3" clipPathUnits="objectBoundingBox">
                <path d="M 0.49,0.03 C 0.68,0.03 0.94,0.44 0.96,0.68 C 0.98,0.90 0.72,0.98 0.48,0.97 C 0.24,0.96 0.02,0.88 0.04,0.66 C 0.06,0.42 0.30,0.03 0.49,0.03 Z" />
              </clipPath>
              <clipPath id="course-blob-5" clipPathUnits="objectBoundingBox">
                <path d="M 0.50,0.03 C 0.66,0.02 0.92,0.22 0.96,0.38 C 0.99,0.54 0.88,0.84 0.74,0.94 C 0.60,1.02 0.38,0.98 0.24,0.92 C 0.10,0.86 0.02,0.58 0.05,0.40 C 0.08,0.22 0.34,0.04 0.50,0.03 Z" />
              </clipPath>
              <clipPath id="course-blob-4" clipPathUnits="objectBoundingBox">
                <path d="M 0.36,0.04 C 0.58,0.01 0.88,0.08 0.95,0.32 C 1.01,0.56 0.94,0.86 0.72,0.95 C 0.50,1.02 0.18,0.94 0.07,0.72 C -0.02,0.50 0.14,0.07 0.36,0.04 Z" />
              </clipPath>
            </defs>
          </svg>

          {/* 2-Column Showcase */}
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
            <div className="w-full lg:w-1/2 flex justify-center relative py-2 sm:py-4">
              <div className="course-blob-stage relative flex items-center justify-center">
                {/* Peeking 2D Botanical Leaves */}
                <svg
                  className="hidden sm:block pointer-events-none absolute -top-6 -right-6 w-36 h-36 sm:w-44 sm:h-44 opacity-90 animate-blob-pulse"
                  viewBox="0 0 160 160"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M 30,130 C 54,84 92,48 142,24" stroke="#2F6B5E" strokeWidth="1.8" strokeLinecap="round" />
                  <ellipse cx="76" cy="72" rx="18" ry="8" transform="rotate(-38 76 72)" fill="#96D2C2" />
                  <ellipse cx="106" cy="48" rx="16" ry="7" transform="rotate(-24 106 48)" fill="#2F6B5E" opacity="0.75" />
                  <ellipse cx="108" cy="84" rx="15" ry="6.5" transform="rotate(14 108 84)" fill="#ACE9D8" />
                  <circle cx="132" cy="34" r="9" fill="#FC9174" />
                  <circle cx="132" cy="34" r="3.5" fill="#FFFFFF" />
                </svg>
                <svg
                  className="hidden sm:block pointer-events-none absolute -bottom-5 -left-6 w-32 h-32 sm:w-40 sm:h-40 opacity-85"
                  viewBox="0 0 160 160"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 130,28 C 96,72 60,104 18,136"
                    stroke="#9A442D"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <ellipse cx="78" cy="96" rx="17" ry="7.5" transform="rotate(-34 78 96)" fill="#96D2C2" />
                  <ellipse cx="52" cy="116" rx="14" ry="6" transform="rotate(18 52 116)" fill="#FC9174" opacity="0.8" />
                  <circle cx="42" cy="86" r="7" fill="#E07A5F" opacity="0.8" />
                </svg>

                {/* Fluid 4-Cornered Water-Puddle Colored Backdrops */}
                <div className="absolute inset-0 bg-secondary-container/75 animate-puddle-a pointer-events-none" />
                <div className="absolute inset-2 bg-primary/15 animate-puddle-b pointer-events-none" />

                {/* Main Dynamic Blob Image */}
                <div
                  className={`relative w-full h-full bg-surface-container-lowest ${activeCourse.clipClass} flex items-center justify-center overflow-hidden hero-center-card transition-all duration-500`}
                >
                  {courses.map((course) => {
                    const isVisible = course.key === activeCourse.key;
                    return (
                      <Image
                        key={course.key}
                        src={course.img}
                        alt={course.alt}
                        width={course.width}
                        height={course.height}
                        loading={course.key === 'yoga' ? 'eager' : 'lazy'}
                        decoding="async"
                        sizes="(min-width: 1024px) 600px, (min-width: 640px) 500px, 300px"
                        className={`absolute inset-0 w-full h-full object-cover mix-blend-multiply animate-float-slow scale-105 transition-opacity duration-300 ${
                          isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Crisp Dynamic Blob SVG Rim Outline */}
                <svg
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d={activeCourse.rimPath} stroke="#FFFFFF" strokeWidth="1.2" opacity="0.9" />
                </svg>

                {/* Floating Meaningful Studio Badges */}
                <div className="absolute top-2 sm:top-3 left-0 sm:-left-4 z-20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-surface-container-lowest hero-center-card border border-outline-variant/25 flex items-center gap-1.5 sm:gap-2">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-secondary shrink-0" />
                  <span className="font-body text-xs sm:text-body-md font-medium text-primary whitespace-nowrap">
                    {activeCourse.pace}
                  </span>
                </div>

                <div className="absolute bottom-2 sm:bottom-4 right-0 sm:-right-4 z-20 px-3.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full bg-primary text-on-primary shadow-lg flex items-center gap-2">
                  <span className="font-body text-xs sm:text-body-md font-medium whitespace-nowrap">
                    {activeCourse.room}
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex justify-start">
              <div className="w-full course-copy-max space-y-3 sm:space-y-6 px-1 sm:px-0">
                <h3 className="font-display italic text-2xl sm:text-display-md text-primary text-balance leading-tight">
                  {activeCourse.title}
                </h3>

                <p className="font-body text-sm sm:text-title-md text-on-surface-variant leading-relaxed text-pretty">
                  {activeCourse.desc}
                </p>

                <div className="space-y-1.5 sm:space-y-2.5 pt-1 sm:pt-2 font-body text-sm sm:text-title-md text-secondary leading-relaxed">
                  <p>
                    <span>Giáo viên:</span>
                    <strong className="font-semibold ml-1">{activeCourse.teacher}</strong>
                  </p>
                  <p>
                    <span>Lịch học:</span>
                    <strong className="font-semibold ml-1">{activeCourse.schedule}</strong>
                  </p>
                  <p>
                    <span>Học phí:</span>
                    <strong className="font-semibold ml-1">{activeCourse.price}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave divider back to airy mist */}
      <svg
        className="w-full h-12 sm:h-16 text-surface-variant/45 fill-current rotate-180"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,32 C320,88 640,-16 960,40 C1200,82 1350,24 1440,12 L1440,80 L0,80 Z" />
      </svg>
    </>
  );
}
