import React from 'react';

interface PartnerLockupProps {
  alt: string;
}

/**
 * HTML/CSS lockup using the real HiFeed logo and the official Databyte Cloud circular mark.
 * Because the Databyte Cloud mark is an icon only, the brand name is rendered as crisp text beside it.
 */
const PartnerLockup: React.FC<PartnerLockupProps> = ({ alt }) => {
  return (
    <div
      role="img"
      aria-label={alt}
      className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-hifeed-border bg-white px-6 py-12 shadow-mineral sm:flex-row sm:gap-10 sm:px-12 sm:py-16"
    >
      <img
        src="/hifeed_logo.png"
        alt="HiFeed"
        width={337}
        height={97}
        className="h-12 w-auto object-contain sm:h-16"
      />
      <span
        aria-hidden="true"
        className="font-display text-3xl font-light leading-none text-hifeed-muted sm:text-4xl"
      >
        &times;
      </span>
      <div className="flex items-center gap-3.5 rounded-2xl bg-hifeed-ink px-5 py-3.5">
        <img
          src="/images/partners/databyte-cloud-logo.webp"
          alt="Databyte Cloud"
          width={128}
          height={128}
          className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
        />
        <span className="font-display text-xl font-bold tracking-tight text-[#D4A574] sm:text-2xl">
          Databyte Cloud
        </span>
      </div>
    </div>
  );
};

export default PartnerLockup;
