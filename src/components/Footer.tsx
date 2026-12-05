import Image from 'next/image';
import { siteInfo } from '@/data/lumiData';

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/40 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs sm:text-body-md text-on-surface-variant text-center sm:text-left">
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          <Image
            src={siteInfo.logo.src}
            alt={siteInfo.brandName}
            width={siteInfo.logo.width}
            height={siteInfo.logo.height}
            loading="lazy"
            decoding="async"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover mix-blend-multiply"
          />
          <span className="font-display italic text-lg sm:text-xl text-primary font-semibold">
            {siteInfo.brandName}
          </span>
          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest">
            {siteInfo.footerTagline}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-balance">{siteInfo.copyright}</p>
      </div>
    </footer>
  );
}
