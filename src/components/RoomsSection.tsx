import Image from 'next/image';
import { studioRooms } from '@/data/lumiData';

export default function RoomsSection() {
  return (
    <section id="ba-phong" className="py-14 sm:py-24 relative overflow-hidden" data-aos="">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Centered Editorial Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-surface-variant/60 sm:bg-surface-container-lowest/90 border border-outline-variant/40 sm:border-outline-variant/30 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary sm:bg-secondary" />
            <span className="font-mono sm:font-body text-xs sm:text-body-md uppercase sm:normal-case tracking-widest sm:tracking-normal font-medium text-on-surface-variant sm:text-primary">
              02 · Không gian riêng tư
            </span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-primary leading-tight tracking-tight text-balance">
            Mỗi bộ môn một{' '}
            <span className="italic text-secondary sm:px-2 sm:py-0.5 sm:rounded-full sm:bg-secondary-container/25">
              căn phòng riêng
            </span>
            , không chung đụng tiếng ồn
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

        {/* Hidden SVG clipPaths: 3 interlocking soft diagonal S-curves */}
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            <clipPath id="room-diag-1" clipPathUnits="objectBoundingBox">
              <path d="M 0,0 L 0.355,0 C 0.315,0.34 0.345,0.68 0.295,1 L 0,1 Z" />
            </clipPath>
            <clipPath id="room-diag-2" clipPathUnits="objectBoundingBox">
              <path d="M 0.361,0 L 0.695,0 C 0.655,0.34 0.685,0.68 0.635,1 L 0.301,1 C 0.351,0.68 0.321,0.34 0.361,0 Z" />
            </clipPath>
            <clipPath id="room-diag-3" clipPathUnits="objectBoundingBox">
              <path d="M 0.701,0 L 1,0 L 1,1 L 0.641,1 C 0.691,0.68 0.661,0.34 0.701,0 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Desktop: 3-Column Soft Diagonal-Seam Stage + Info Row Below */}
        <div className="hidden lg:block">
          <div className="relative w-full rooms-stage rounded-pebble overflow-hidden hero-center-card bg-surface-container-lowest">
            {studioRooms.map((room) => (
              <div key={room.id} className={`absolute inset-0 ${room.polyClass} overflow-hidden`}>
                <Image
                  src={room.src}
                  alt={room.alt}
                  width={room.width}
                  height={room.height}
                  loading="lazy"
                  decoding="async"
                  sizes="40vw"
                  className={`${room.imgPlacementClass} h-full object-cover object-center`}
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-8 mt-8 px-2">
            {studioRooms.map((room) => (
              <div key={room.id} className="space-y-2">
                <span className={`font-body text-body-md font-medium ${room.accentClass} block`}>
                  {room.meta}
                </span>
                <h3 className="font-display text-headline-md text-on-surface">{room.title}</h3>
                <p className="text-body-md text-on-surface-variant text-balance">{room.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet: Clean Stacked Pebble Cards */}
        <div className="space-y-6 lg:hidden">
          {studioRooms.map((room) => (
            <article
              key={room.id}
              className="rounded-pebble overflow-hidden bg-surface-container-lowest hero-center-card border border-outline-variant/20"
            >
              <Image
                src={room.src}
                alt={room.alt}
                width={room.width}
                height={room.height}
                loading="lazy"
                decoding="async"
                sizes="100vw"
                className="w-full h-52 sm:h-64 object-cover"
              />
              <div className="p-4 sm:p-6 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-secondary">{room.meta}</p>
                <h3 className="font-display text-xl sm:text-headline-md font-semibold text-primary">
                  {room.title}
                </h3>
                <p className="text-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                  {room.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
