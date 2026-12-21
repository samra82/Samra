import { MARQUEE_ITEMS } from '../data/portfolio';

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-zinc-800/80 bg-[#0D0D10] py-4 select-none"
      aria-label="Core areas of focus"
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="font-serif text-lg italic text-zinc-300 whitespace-nowrap sm:text-xl">
              {item}
            </span>
            <span className="text-xs text-[#F2B705]" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
