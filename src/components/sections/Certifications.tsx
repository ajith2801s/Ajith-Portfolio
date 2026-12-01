import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const Certifications: React.FC = () => {
  const showAchievements =
    PORTFOLIO_CONFIG.sectionVisibility.achievements && PORTFOLIO_CONFIG.achievements.length > 0;
  const showCerts = PORTFOLIO_CONFIG.sectionVisibility.certifications;

  if (!showAchievements && !showCerts) {
    return null;
  }

  return (
    <section
      id="recognition"
      className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24 border-b border-[#0B090E]/10"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7047FF]">
          07 / Achievements &amp; Certifications
        </span>
        <span className="h-[1px] flex-1 bg-[#0B090E]/10" />
      </div>

      <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="heading-editorial text-[clamp(2rem,5vw,4rem)] text-[#0B090E]">
          MILESTONES<span className="text-[#7047FF]">.</span>
        </h2>
        <p className="max-w-md text-sm sm:text-base text-[#77737D]">
          Practical engineering milestones, leadership initiatives, and verified credential status.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {showAchievements && (
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PORTFOLIO_CONFIG.achievements.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#0B090E]/12 bg-[#FAF9FC] p-6 transition hover:border-[#7047FF]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#7047FF]">
                    0{idx + 1}
                  </span>
                  <Award className="h-4 w-4 text-[#7047FF]" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-lg font-extrabold tracking-tight text-[#0B090E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77737D]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {showCerts && (
          <div className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-[#0B090E]/12 bg-[#FAF9FC] p-6 flex flex-col justify-between">
              <div>
                <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#7047FF]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Certifications</span>
                </div>
                {PORTFOLIO_CONFIG.certifications.length > 0 ? (
                  <ul className="space-y-3">
                    {PORTFOLIO_CONFIG.certifications.map((cert) => (
                      <li key={cert.id} className="text-sm text-[#0B090E]">
                        <div className="font-bold">{cert.title}</div>
                        <div className="font-mono text-xs text-[#77737D]">
                          {cert.issuer} · {cert.year}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-[#77737D]">
                    {PORTFOLIO_CONFIG.certificationsNote}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#0B090E]/10 font-mono text-[11px] uppercase tracking-wider text-[#0B090E]/70">
                Pursuing: Cloud Security &amp; Linux Systems Engineering
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
