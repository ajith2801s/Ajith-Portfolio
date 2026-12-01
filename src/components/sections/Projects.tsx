import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '@/data/portfolio';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  // Light-dismiss fallback for browsers without native closedby="any" support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!PORTFOLIO_CONFIG.sectionVisibility.projects || PORTFOLIO_CONFIG.projects.length === 0) {
    return null;
  }

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24 border-b border-[#0B090E]/10"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7047FF]">
          05 / Selected Projects
        </span>
        <span className="h-[1px] flex-1 bg-[#0B090E]/10" />
      </div>

      <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="heading-editorial text-[clamp(2rem,5vw,4rem)] text-[#0B090E]">
          SELECTED WORK<span className="text-[#7047FF]">.</span>
        </h2>
        <p className="max-w-md text-sm sm:text-base text-[#77737D]">
          Practical engineering projects spanning Android applications, Linux systems programming, and digital product ventures.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_CONFIG.projects.map((proj) => (
          <article
            key={proj.id}
            className="group flex flex-col justify-between rounded-2xl border border-[#0B090E]/12 bg-[#FAF9FC] p-6 sm:p-8 transition-all hover:border-[#7047FF]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs font-semibold text-[#7047FF]">
                  {proj.index} · {proj.platform.toUpperCase()}
                </span>
                {proj.role && (
                  <span className="rounded-full border border-[#0B090E]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#77737D]">
                    {proj.role}
                  </span>
                )}
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B090E] group-hover:text-[#7047FF] transition-colors">
                {proj.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0B090E]/75">
                {proj.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F4F1F7] px-3 py-1 font-mono text-[11px] text-[#0B090E]/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#0B090E]/10">
              <button
                type="button"
                onClick={() => setSelectedProject(proj)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B090E] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#FAF9FC] transition hover:bg-[#7047FF] cursor-pointer"
              >
                <span>View case study · {proj.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {proj.url && (
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#77737D] transition hover:text-[#7047FF]"
                >
                  <span>Visit site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Native accessible modal dialog for project case studies */}
      <dialog
        ref={dialogRef}
        aria-labelledby="case-study-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        onClose={() => {
          if (dialogRef.current) {
            dialogRef.current.returnValue = '';
          }
          setSelectedProject(null);
        }}
        className="case-study-dialog m-auto max-w-2xl w-[calc(100%-2rem)] rounded-3xl border border-[#0B090E]/15 bg-[#FAF9FC] p-6 sm:p-8 text-[#0B090E] shadow-2xl"
      >
        {selectedProject && (
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#7047FF]">
                  Case Study {selectedProject.index} · {selectedProject.platform}
                </div>
                <h1
                  id="case-study-title"
                  className="mt-2 heading-editorial text-3xl sm:text-4xl text-[#0B090E]"
                >
                  {selectedProject.title}
                </h1>
                {selectedProject.role && (
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#77737D]">
                    Role: {selectedProject.role}
                  </p>
                )}
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label={`Close ${selectedProject.title} case study`}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0B090E]/15 text-[#0B090E] transition hover:border-[#7047FF] hover:text-[#7047FF] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed text-[#0B090E]/80">
              <div>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7047FF]">
                  Overview
                </h2>
                <p className="mt-1.5">{selectedProject.caseStudy.overview}</p>
              </div>

              <div>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7047FF]">
                  Architecture &amp; Engineering
                </h2>
                <p className="mt-1.5">{selectedProject.caseStudy.architecture}</p>
              </div>

              <div>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7047FF]">
                  Key Highlights
                </h2>
                <ul className="mt-2 space-y-2 list-disc pl-5">
                  {selectedProject.caseStudy.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {selectedProject.caseStudy.concepts && (
                <div>
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7047FF]">
                    Core Systems Concepts
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProject.caseStudy.concepts.map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-[#7047FF]/30 bg-[#7047FF]/8 px-3 py-1 font-mono text-xs text-[#0B090E]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7047FF]">
                  Technologies
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F4F1F7] px-3 py-1 font-mono text-xs text-[#0B090E]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#0B090E]/10 pt-5">
              {selectedProject.url && (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#7047FF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5D33F5]"
                >
                  <span>Visit website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="rounded-full border border-[#0B090E]/20 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#0B090E] transition hover:border-[#7047FF] hover:text-[#7047FF] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
