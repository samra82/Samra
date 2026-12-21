import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EXPERTISE_PILLARS } from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ExpertiseExplorer() {
  const [activeId, setActiveId] = useState(EXPERTISE_PILLARS[0].id);
  const active = EXPERTISE_PILLARS.find((item) => item.id === activeId) ?? EXPERTISE_PILLARS[0];

  return (
    <section
      id="expertise"
      className="border-t border-zinc-800/80 bg-[#0C0C0F] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs tabular-nums text-[#F2B705]">02. Focus &amp; Thinking</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            How I approach intelligent systems
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Switch between disciplines to explore the mental models behind my product work and
            mentoring practice.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left selector column — clean hairline rows */}
          <div
            role="tablist"
            aria-label="Areas of expertise"
            className="divide-y divide-zinc-800/80 border-y border-zinc-800/80 lg:col-span-5"
          >
            {EXPERTISE_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(pillar.id)}
                  className="group relative flex w-full items-center justify-between gap-4 py-5 text-left transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        isSelected ? 'text-[#F2B705]' : 'text-zinc-500 group-hover:text-zinc-300'
                      }`}
                    >
                      {pillar.index}
                    </span>
                    <div>
                      <span
                        className={`block font-display text-lg font-semibold transition-colors sm:text-xl ${
                          isSelected ? 'text-zinc-100' : 'text-zinc-400 group-hover:text-zinc-200'
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                      isSelected
                        ? 'translate-x-0 text-[#F2B705]'
                        : '-translate-x-1 text-zinc-600 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right animated detail + architectural flow diagram */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-7 sm:p-10"
              >
                <p className="font-mono text-xs tabular-nums text-[#F2B705]">
                  {active.index} · {active.shortLabel}
                </p>
                <h3 className="mt-3 font-serif text-2xl italic text-zinc-100 sm:text-3xl">
                  &ldquo;{active.lead}&rdquo;
                </h3>
                <p className="mt-4 max-w-[62ch] text-sm leading-[1.7] text-zinc-300 sm:text-base">
                  {active.description}
                </p>

                {/* Conceptual flow schematic */}
                <div className="mt-8 border-t border-zinc-800/80 pt-7">
                  <p className="mb-4 text-xs font-medium text-zinc-400">Working Sequence</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {active.diagramNodes.map((node, i) => (
                      <motion.div
                        key={node.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.32, delay: i * 0.06, ease: EASE }}
                        className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0C0C0F] p-4"
                      >
                        <span className="font-mono text-[11px] tabular-nums text-[#F2B705]">
                          Step {i + 1}
                        </span>
                        <div className="mt-3">
                          <p className="font-display text-sm font-semibold text-zinc-100">
                            {node.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                            {node.detail}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Guiding principles */}
                <ul className="mt-8 space-y-2.5 border-t border-zinc-800/80 pt-6 text-sm text-zinc-300">
                  {active.principles.map((principle) => (
                    <li key={principle} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-[#F2B705] shrink-0" aria-hidden="true" />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
