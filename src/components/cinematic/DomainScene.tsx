import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

/**
 * Scene 06 — Development Domains
 * SOFTWARE / ANDROID / CLOUD SEC with purple slash separators
 * Subtitle: SOFTWARE DEVELOPMENT · ANDROID · LINUX SYSTEMS · CLOUD SECURITY
 * Portrait stays blurred in the background while text remains crisp.
 */
export const DomainScene: React.FC = () => {
  return (
    <div
      data-scene="domain"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-4 text-center opacity-0"
    >
      <div data-domain-title className="relative z-20 max-w-full">
        <h2 className="heading-editorial text-[clamp(1.35rem,6.2vw,6.75rem)] text-[#0B090E] whitespace-nowrap">
          {PORTFOLIO_CONFIG.identity.domains.map((domain, idx) => (
            <React.Fragment key={domain}>
              {idx > 0 && <span className="text-[#7047FF]"> / </span>}
              {domain}
            </React.Fragment>
          ))}
        </h2>
      </div>

      <p
        data-domain-subtitle
        className="relative z-20 mt-3 sm:mt-5 max-w-2xl font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.2em] text-[#0B090E]/75 uppercase"
      >
        {PORTFOLIO_CONFIG.identity.domainsSubtitle}
      </p>
    </div>
  );
};
