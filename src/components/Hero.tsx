import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Layers } from 'lucide-react';
import { FOCUS_STRIP, HERO_IMAGE, SOCIAL_LINKS } from '../data/portfolio';
import { AmbientCanvas } from './AmbientCanvas';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const visualRef = useRef<HTMLDivElement | null>(null);

  // Subtle magnetic 3D tilt on hero visual frame
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 160, damping: 24 });
  const springY = useSpring(my, { stiffness: 160, damping: 24 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = visualRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20">
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <AmbientCanvas />

      {/* Measured ambient amber wash behind hero prism */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#F2B705]/[0.06] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* Split-screen hero with balanced heights */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic authority */}
          <div className="flex flex-col justify-between py-2 lg:col-span-7 lg:py-4">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mb-6 text-sm text-zinc-400"
              >
                <span>AI Startup Mentor</span>
                <span className="mx-2 text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span>AI Product Builder</span>
                <span className="mx-2 text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span>Karachi, Pakistan</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
                className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-zinc-100"
              >
                Turning complex AI ideas into{' '}
                <span className="font-serif italic font-normal text-[#F2B705]">practical</span>,
                human-centered products.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
                className="mt-7 max-w-[60ch] text-base leading-[1.7] text-zinc-300 sm:text-[17px]"
              >
                I&rsquo;m Samra Shafiq. I build early-stage products like{' '}
                <span className="text-zinc-100 font-medium">Warraq</span>, mentor students and
                emerging founders in AI, and explore agentic systems, Model Context Protocol (MCP),
                and cognitive interfaces that amplify real human judgment.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <a
                href="#work"
                className="group inline-flex h-11 items-center gap-2 rounded-lg bg-[#F2B705] px-6 text-sm font-semibold text-[#09090B] transition-colors duration-200 hover:bg-[#FACC15] whitespace-nowrap shrink-0"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <div className="flex items-center gap-5 text-sm font-medium text-zinc-300">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-zinc-700 pb-0.5 transition-colors hover:border-[#F2B705] hover:text-zinc-100 whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-zinc-700 pb-0.5 transition-colors hover:border-[#F2B705] hover:text-zinc-100 whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right column: Architectural editorial visual with smooth tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
            className="lg:col-span-5"
            style={{ perspective: 1000 }}
          >
            <motion.div
              ref={visualRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY }}
              className="group relative h-[380px] w-full overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111114] sm:h-[440px] lg:h-full lg:min-h-[470px]"
            >
              {!imgError ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#18181B] via-[#111114] to-[#09090B] p-8 text-center">
                  <Layers className="mb-3 h-10 w-10 text-[#F2B705]/70" />
                  <p className="font-display text-lg text-zinc-200">Samra Shafiq Studio</p>
                  <p className="mt-1 text-xs text-zinc-500">AI Products · Mentorship · Systems</p>
                </div>
              )}

              {/* Subtle bottom gradient scrim for clean caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-5">
                <p className="text-xs text-zinc-300">
                  <span className="font-medium text-zinc-100">Warraq</span>
                  <span className="mx-2 text-zinc-500" aria-hidden="true">
                    ·
                  </span>
                  <span>Agentic Systems</span>
                  <span className="mx-2 text-zinc-500" aria-hidden="true">
                    ·
                  </span>
                  <span>Mentorship</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-width 4-column focus strip directly beneath hero split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: EASE }}
          className="mt-14 grid grid-cols-1 gap-6 border-t border-zinc-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {FOCUS_STRIP.map((item) => (
            <div key={item.index} className="flex flex-col gap-1.5">
              <span className="font-mono text-xs tabular-nums text-[#F2B705]">{item.index}</span>
              <h2 className="font-display text-base font-semibold text-zinc-100">{item.title}</h2>
              <p className="text-sm leading-relaxed text-zinc-400">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
