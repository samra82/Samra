import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectLightbox({ project, onClose, onPrev, onNext }: ProjectLightboxProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6 lg:p-10"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114]"
          >
            {/* Top utility bar */}
            <div className="flex items-center justify-between gap-4 border-b border-zinc-800/90 px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="font-mono tabular-nums text-[#F2B705]">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable case study body */}
            <div className="overflow-y-auto">
              {/* Media frame */}
              <div className="relative aspect-[16/9] max-h-[380px] w-full overflow-hidden bg-[#09090B]">
                {project.visualType === 'image' && project.image && !imgError ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <DataSweeperVisual large />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111114] to-transparent"
                />
              </div>

              <div className="px-6 py-8 sm:px-10 sm:py-10">
                <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
                  <div>
                    <h3
                      id="lightbox-title"
                      className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
                    >
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-400">
                      {project.subtitle}
                      <span className="mx-2 text-zinc-600" aria-hidden="true">
                        ·
                      </span>
                      {project.role}
                    </p>
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F2B705] px-5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#FACC15] whitespace-nowrap shrink-0"
                    >
                      <span>{project.linkLabel ?? 'View Project'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <p className="mt-6 max-w-[70ch] text-base leading-relaxed text-zinc-200">
                  {project.summary}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-8 border-t border-zinc-800/80 pt-8 md:grid-cols-3">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F2B705]">Challenge</h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F2B705]">Approach</h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.approach}</p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F2B705]">Outcome</h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.outcome}</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-zinc-800/80 pt-6 text-xs text-zinc-400">
                  <span className="font-medium text-zinc-200">Tools &amp; Focus:</span>
                  {project.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-3">
                      <span>{tech}</span>
                      {idx < project.stack.length - 1 && (
                        <span className="text-zinc-700" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Crisp typographic and inline SVG data-grid visual for the Data Sweeper utility
 * (keeps visual richness consistent with our generated editorial photographs).
 */
export function DataSweeperVisual({ large = false }: { large?: boolean }) {
  const rows = [
    ['column_a', 'normalized', 'verified'],
    ['date_raw', 'ISO-8601', 'parsed'],
    ['records', 'deduplicated', 'clean'],
    ['export', 'csv / xlsx', 'ready'],
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#18181D] via-[#111114] to-[#0B0B0D] p-6 sm:p-8">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
      >
        <defs>
          <pattern id="sweep-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#a1a1aa" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sweep-grid)" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-zinc-400">
        <span>Data Pipeline Schema</span>
        <span className="text-[#F2B705]">Python · Streamlit</span>
      </div>

      <div
        className={`relative z-10 my-auto w-full ${
          large ? 'max-w-2xl mx-auto py-8' : 'py-4'
        } divide-y divide-zinc-800/90 border-y border-zinc-800/90 font-mono text-xs`}
      >
        {rows.map(([field, transform, state]) => (
          <div key={field} className="grid grid-cols-3 items-center gap-4 py-2.5">
            <span className="text-zinc-200 truncate">{field}</span>
            <span className="text-zinc-400 truncate">{transform}</span>
            <span className="text-right text-[#F2B705]">{state}</span>
          </div>
        ))}
      </div>

      <div className="relative z-10 text-xs text-zinc-500">
        Structured cleanup workflow for CSV &amp; Excel files
      </div>
    </div>
  );
}
