import { motion } from 'framer-motion';
import { JOURNEY_ITEMS } from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

export function MentoringAbout() {
  return (
    <section id="mentoring" className="border-t border-zinc-800/80 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Hairline-divided editorial journey & mentoring */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tabular-nums text-[#F2B705]">03. Mentoring &amp; Path</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              From technical knowledge to shipped work
            </h2>
          </div>

          <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80 lg:col-span-8">
            {JOURNEY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-1">
                  <span className="font-mono text-xs tabular-nums text-[#F2B705]">{item.index}</span>
                </div>
                <div className="sm:col-span-11">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="font-display text-xl font-semibold text-zinc-100">
                      {item.title}
                    </h3>
                    <span className="text-xs text-zinc-400">{item.context}</span>
                  </div>
                  <p className="mt-3 max-w-[64ch] text-sm leading-[1.7] text-zinc-300 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quiet, high-impact editorial About statement */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mt-20 border-t border-zinc-800/80 pt-16 lg:mt-24 lg:pt-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <p className="font-mono text-xs tabular-nums text-[#F2B705] lg:col-span-3">
              04. Philosophy
            </p>
            <div className="lg:col-span-9">
              <p className="font-serif text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.35] text-zinc-100">
                The most enduring AI products aren&rsquo;t the loudest demos—they&rsquo;re the quiet,
                well-reasoned tools that respect human cognition and solve a stubborn real-world
                problem cleanly.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-800/80 pt-8 text-sm text-zinc-300 sm:grid-cols-3">
                <div>
                  <p className="font-display font-semibold text-zinc-100">Engineering Stack</p>
                  <p className="mt-1.5 leading-relaxed text-zinc-400">
                    Next.js · React · TypeScript · Tailwind CSS · Python · FastAPI
                  </p>
                </div>
                <div>
                  <p className="font-display font-semibold text-zinc-100">AI Focus</p>
                  <p className="mt-1.5 leading-relaxed text-zinc-400">
                    Agentic Systems · MCP · Multimodal APIs · Automation
                  </p>
                </div>
                <div>
                  <p className="font-display font-semibold text-zinc-100">Collaboration</p>
                  <p className="mt-1.5 leading-relaxed text-zinc-400">
                    Mentoring · Early-Stage Product Reviews · Workshops
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
