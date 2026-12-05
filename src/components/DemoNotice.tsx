import Image from 'next/image';
import { siteInfo } from '@/data/lumiData';

export default function DemoNotice() {
  const { demoNotice } = siteInfo;

  return (
    <div className="demo-notice" role="note">
      <div className="demo-notice-inner">
        <Image
          src={demoNotice.logoSrc}
          alt={demoNotice.logoAlt}
          width={42}
          height={20}
          priority
          className="demo-notice-logo"
        />
        <p>
          {demoNotice.prefix} <strong>{demoNotice.brand}</strong>
          {demoNotice.suffix}
        </p>
      </div>
    </div>
  );
}
