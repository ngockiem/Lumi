'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { courses, experienceOptions, siteInfo, visitImages } from '@/data/lumiData';

interface CustomSelectProps {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function CustomSelect({
  id,
  label,
  value,
  options,
  onChange,
  isOpen,
  onToggle,
  onClose,
}: CustomSelectProps) {
  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  return (
    <div>
      <label
        id={`${id}-label`}
        className="block text-[11px] sm:text-xs uppercase tracking-wider text-on-surface-variant mb-1"
      >
        {label}
      </label>
      <div className="custom-select-wrap relative">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-labelledby={`${id}-label`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className="w-full px-4 py-2 text-sm rounded-full bg-surface lg:bg-surface-container-lowest border border-outline-variant text-on-surface flex items-center justify-between gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary transition-colors"
        >
          <span className="truncate">{selectedOption.label}</span>
          <svg
            className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        <ul
          role="listbox"
          tabIndex={-1}
          className={`absolute left-0 right-0 top-full mt-1.5 z-30 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl shadow-xl py-1 overflow-hidden transition-all duration-200 origin-top ${
            isOpen
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
          }`}
        >
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(opt.value);
                  onClose();
                }}
                className={`px-4 py-2 text-sm cursor-pointer flex items-center justify-between transition-colors hover:bg-surface-variant/70 ${
                  selected
                    ? 'text-primary font-medium bg-surface-variant/45'
                    : 'text-on-surface'
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`w-2 h-2 rounded-full bg-primary transition-opacity ${
                    selected ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function BookingSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(courses[0].tabLabel);
  const [selectedExp, setSelectedExp] = useState(experienceOptions[0].value);
  const [openDropdown, setOpenDropdown] = useState<'course' | 'exp' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const formWrapRef = useRef<HTMLDivElement>(null);

  const courseOptions = courses.map((c) => ({
    value: c.tabLabel,
    label: c.selectLabel,
  }));

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest('.custom-select-wrap')) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setPhone('');
    setSelectedCourse(courses[0].tabLabel);
    setSelectedExp(experienceOptions[0].value);
  };

  return (
    <section
      id="dat-lich"
      className="py-14 sm:py-24 bg-surface-variant/35 sm:bg-transparent relative"
      data-aos=""
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Centered Editorial Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant/40 sm:border-outline-variant/30 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="font-mono sm:font-body text-xs sm:text-body-md uppercase sm:normal-case tracking-widest sm:tracking-normal font-medium text-on-surface-variant sm:text-primary">
              05 · Ghé Lumi
            </span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-primary leading-tight tracking-tight text-balance">
            Ghé Lumi{' '}
            <span className="italic text-secondary sm:px-2 sm:py-0.5 sm:rounded-full sm:bg-secondary-container/25">
              tập thử một buổi
            </span>{' '}
            nhé?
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

        {/* Hidden SVG clipPaths: 3 interlocking soft wavy white seams */}
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            <clipPath id="booking-wave-1" clipPathUnits="objectBoundingBox">
              <path d="M 0,0 L 0.345,0 C 0.305,0.34 0.335,0.68 0.285,1 L 0,1 Z" />
            </clipPath>
            <clipPath id="booking-wave-2" clipPathUnits="objectBoundingBox">
              <path d="M 0.351,0 L 0.675,0 C 0.635,0.34 0.665,0.68 0.615,1 L 0.291,1 C 0.341,0.68 0.311,0.34 0.351,0 Z" />
            </clipPath>
            <clipPath id="booking-wave-3" clipPathUnits="objectBoundingBox">
              <path d="M 0.681,0 L 1,0 L 1,1 L 0.621,1 C 0.671,0.68 0.641,0.34 0.681,0 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* 3-Column Stage: Storefront | 2D Map | Trial Form */}
        <div className="flex flex-col gap-5 sm:gap-6 lg:block lg:relative lg:w-full booking-stage lg:rounded-pebble lg:overflow-hidden lg:hero-center-card lg:bg-surface-container-lowest">
          {/* Column 1: Exterior Storefront */}
          <div className="rounded-pebble overflow-hidden hero-center-card bg-surface-container-lowest h-64 sm:h-96 lg:rounded-none lg:shadow-none lg:h-auto lg:absolute lg:inset-0 booking-col-1">
            <Image
              src={visitImages.storefront.src}
              alt={visitImages.storefront.alt}
              width={visitImages.storefront.width}
              height={visitImages.storefront.height}
              loading="lazy"
              decoding="async"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="h-full booking-img-1 object-cover object-[center_40%]"
            />
          </div>

          {/* Column 2: Clean 2D Map + Xem Bản Đồ Button */}
          <div className="relative rounded-pebble overflow-hidden hero-center-card bg-surface-container-lowest h-72 sm:h-96 lg:rounded-none lg:shadow-none lg:h-auto lg:absolute lg:inset-0 booking-col-2">
            <Image
              src={visitImages.map.src}
              alt={visitImages.map.alt}
              width={visitImages.map.width}
              height={visitImages.map.height}
              loading="lazy"
              decoding="async"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-full booking-img-2 object-cover object-center"
            />
            <a
              href={siteInfo.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lumi-hover absolute booking-map-btn z-10 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant/50 text-primary text-xs sm:text-body-md font-medium shadow-md hover:bg-primary hover:text-on-primary transition-colors"
            >
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Xem Bản Đồ</span>
            </a>
          </div>

          {/* Column 3: Trial Registration Form */}
          <div
            ref={formWrapRef}
            className="rounded-pebble bg-surface-container-lowest lg:bg-transparent hero-center-card lg:rounded-none lg:shadow-none lg:absolute lg:inset-0 booking-col-3 border border-outline-variant/25 lg:border-0"
          >
            <div className="booking-panel-3 h-full lg:bg-surface-variant/65 p-5 sm:p-8 lg:pl-20 lg:pr-7 lg:py-6 flex flex-col justify-center space-y-3.5">
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Để lại tên và số Zalo, Lumi sẽ nhắn chọn giờ tập nhẹ nhàng phù hợp với bạn.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="book-name"
                    className="block text-[11px] sm:text-xs uppercase tracking-wider text-on-surface-variant mb-1"
                  >
                    Tên của bạn
                  </label>
                  <input
                    id="book-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ví dụ: Minh Anh"
                    className="w-full px-4 py-2 text-sm rounded-full bg-surface lg:bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="book-phone"
                    className="block text-[11px] sm:text-xs uppercase tracking-wider text-on-surface-variant mb-1"
                  >
                    Số điện thoại / Zalo
                  </label>
                  <input
                    id="book-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0908 ..."
                    className="w-full px-4 py-2 text-sm rounded-full bg-surface lg:bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                  />
                </div>

                <CustomSelect
                  id="book-class"
                  label="Lớp bạn muốn thử"
                  value={selectedCourse}
                  options={courseOptions}
                  onChange={setSelectedCourse}
                  isOpen={openDropdown === 'course'}
                  onToggle={() => setOpenDropdown((prev) => (prev === 'course' ? null : 'course'))}
                  onClose={() => setOpenDropdown(null)}
                />

                <CustomSelect
                  id="book-exp"
                  label="Bạn đã từng tập chưa?"
                  value={selectedExp}
                  options={experienceOptions}
                  onChange={setSelectedExp}
                  isOpen={openDropdown === 'exp'}
                  onToggle={() => setOpenDropdown((prev) => (prev === 'exp' ? null : 'exp'))}
                  onClose={() => setOpenDropdown(null)}
                />

                <button
                  type="submit"
                  className="btn-lumi-hover relative overflow-hidden w-full py-3 rounded-full bg-primary text-on-primary text-sm font-medium hover:bg-primary-container transition-colors shadow-md"
                >
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
                    viewBox="0 0 360 56"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <path d="M-6,46 C22,30 42,10 68,4 C54,24 34,40 8,54 Z" fill="#96D2C2" />
                    <ellipse cx="26" cy="18" rx="9" ry="4" transform="rotate(-28 26 18)" fill="#ACE9D8" />
                    <ellipse cx="48" cy="12" rx="7" ry="3.5" transform="rotate(-15 48 12)" fill="#FC9174" />
                    <path d="M306,54 C322,36 338,18 364,10 L364,28 C344,36 328,48 316,58 Z" fill="#96D2C2" />
                    <circle cx="326" cy="18" r="5" fill="#FC9174" />
                    <ellipse cx="342" cy="36" rx="8" ry="3.5" transform="rotate(24 342 36)" fill="#ACE9D8" />
                  </svg>
                  <span className="relative z-10">Đăng ký tập thử 1 buổi</span>
                </button>

                {submitted && (
                  <p className="text-center text-xs text-primary font-medium pt-1">
                    Đã nhận thông tin! Lumi sẽ nhắn Zalo xác nhận giờ tập thử 1 buổi cho bạn trong ít phút.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Contact Information Below the 3 Columns */}
        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-outline-variant/50 flex flex-col items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-body-md text-on-surface text-center">
          <div className="space-y-1">
            <p>
              <strong className="text-primary">Địa chỉ:</strong> {siteInfo.contact.address}
            </p>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              <strong>Địa chỉ cũ:</strong> {siteInfo.contact.oldAddress}
            </p>
          </div>
          <p>
            <strong className="text-primary">Zalo / Hotline:</strong>{' '}
            <span className="font-mono text-primary font-medium">{siteInfo.contact.hotline}</span>
          </p>
          <p>
            <strong className="text-primary">Facebook:</strong>{' '}
            <a
              href={siteInfo.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:underline font-medium"
            >
              {siteInfo.contact.facebookLabel}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
