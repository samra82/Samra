import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { DataSweeperVisual, ProjectLightbox } from './ProjectLightbox';

const CATEGORIES = ['All Work', 'AI Systems', 'Publishing', 'Mentorship', 'Tooling'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

const EASE = [0.16, 1, 0.3, 1] as const;

export function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All Work');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Work') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const selectedIndex = useMemo(
    () => PROJECTS.findIndex((p) => p.id === selectedId),
    [selectedId],
  );
  const selectedProject: ProjectItem | null = selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  const handlePrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedId(PROJECTS[prevIdx].id);
  };

  const handleNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % PROJECTS.length;
    setSelectedId(PROJECTS[nextIdx].id);
  };

  return (
    <section id="work" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section header & interactive segmented filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-800/80 pb-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <p className="font-mono text-xs tabular-nums text-[#F2B705]">01. Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Products, systems &amp; experiments
            </h2>
            <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-zinc-400 sm:text-base">
              Built at the intersection of practical AI engineering, typography, and clear human
              workflows. Select any piece to inspect the case study.
            </p>
          </motion.div>

          {/* Segmented filter controls with Framer Motion layoutId highlight */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-800/90 bg-[#111114] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#09090B]' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#F2B705]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFeatured = activeFilter === 'All Work' && project.featured;
              const isRowThreeLeft = activeFilter === 'All Work' && idx === 3;
              const isRowThreeRight = activeFilter === 'All Work' && idx === 4;

              const spanClass = isFeatured
                ? 'lg:col-span-7 lg:row-span-2'
                : isRowThreeLeft
                  ? 'lg:col-span-7'
                  : isRowThreeRight
                    ? 'md:col-span-2 lg:col-span-5'
                    : 'lg:col-span-5';

              const mediaHeight = isFeatured
                ? 'aspect-[4/3] lg:aspect-auto lg:min-h-[420px] lg:flex-1'
                : isRowThreeLeft
                  ? 'aspect-[16/10] lg:h-[290px]'
                  : isRowThreeRight
                    ? 'h-[260px] lg:h-[290px]'
                    : 'aspect-[4/3] lg:h-[250px]';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: EASE }}
                  className={`${spanClass} group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111114] transition-colors duration-200 hover:border-zinc-600/90`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F2B705]"
                  >
                    {/* Visual frame */}
                    <div
                      className={`relative w-full overflow-hidden bg-[#0B0B0E] ${mediaHeight}`}
                    >
                      {project.visualType === 'image' &&
                      project.image &&
                      !brokenImages[project.id] ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                        />
                      ) : (
                        <DataSweeperVisual />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114]/65 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-35"
                      />
                    </div>

                    {/* Text content — zero-pill metadata */}
                    <div
                      className={`flex flex-1 flex-col justify-between p-6 ${
                        isFeatured ? 'lg:p-8 lg:flex-none' : 'lg:p-6'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4 text-xs text-zinc-400">
                          <span>
                            <span className="font-mono tabular-nums text-[#F2B705]">
                              {project.index}
                            </span>
                            <span className="mx-2 text-zinc-600" aria-hidden="true">
                              ·
                            </span>
                            <span>{project.category}</span>
                            <span className="mx-2 text-zinc-600" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono tabular-nums">{project.year}</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F2B705]" />
                        </div>

                        <h3
                          className={`mt-3 font-display font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-[#F2B705] ${
                            isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                          {project.subtitle}
                        </p>

                        {(isFeatured || isRowThreeLeft) && (
                          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-zinc-300">
                            {project.summary}
                          </p>
                        )}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-zinc-800/70 pt-4 text-xs text-zinc-500">
                        {project.stack.slice(0, 4).map((tech, tIdx, arr) => (
                          <span key={tech} className="inline-flex items-center gap-2.5">
                            <span>{tech}</span>
                            {tIdx < arr.length - 1 && <span aria-hidden="true">·</span>}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
