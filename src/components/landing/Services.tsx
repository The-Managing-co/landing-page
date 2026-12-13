import { SectionLabel } from "./SectionLabel";
import { Plus, ArrowUpRight } from "lucide-react";
const services = [
  [
    "AI systems",
    "We turn repetitive work into intelligent infrastructure that moves at the speed of your ambition.",
    "Automation / Intelligence",
    "Workflow audits, custom assistants and integrations.",
    "bg-paper text-ink",
  ],
  [
    "Brand architecture",
    "A sharp point of view, designed to be recognised and built to compound.",
    "Positioning / Identity",
    "Brand strategy, naming and visual identity systems.",
    "bg-card",
  ],
  [
    "Growth strategy",
    "The signal inside the noise. We find the levers that make your next chapter inevitable.",
    "Strategy / Operations",
    "Market research, launch plans and growth experiments.",
    "bg-signal text-ink",
  ],
];
export default function Services() {
  return (
    <section id="services" className="wrap blockspace">
      <SectionLabel title="01 — What we do" note="Built for the next move" />
      <div className="mb-[6vw] grid gap-8 md:grid-cols-[2fr_1fr]">
        <h2>
          We find the <span className="text-signal">signal</span>
          <br />
          inside the noise.
        </h2>
        <div>
          <p className="mb-6 max-w-[21em] text-[max(18px,1.4vw)] leading-snug text-white/70">
            Your next chapter is already in the room. We help you see it, shape
            it and give it momentum.
          </p>
          <a
            className="inline-flex gap-2 border-b border-signal/60 pb-2 text-sm font-bold"
            href="#contact"
          >
            Talk to us <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.75fr_1fr_1fr]">
        {services.map(([title, copy, tag, detail, color], i) => (
          <details
            key={title}
            className={"group relative overflow-hidden md:max-lg:first:col-span-2 " + color}
          >
            <summary className="relative flex min-h-[max(320px,25vw)] cursor-pointer list-none flex-col justify-between gap-6 p-[max(20px,1.6vw)] [&::-webkit-details-marker]:hidden">
              <span className="font-mono text-xs">0{i + 1}</span>
              <div>
                <h3 className="text-[max(30px,3vw)] font-medium">{title}</h3>
                <p className="mt-4 max-w-[21em] text-[max(14px,1vw)] opacity-65">
                  {copy}
                </p>
              </div>
              <span className="flex items-center justify-between border-t border-current/20 pt-3 font-mono text-[max(10px,.75vw)] uppercase">
                {tag}
                <Plus
                  className="transition-transform group-open:rotate-45"
                  size={19}
                />
              </span>
            </summary>
            <p className="px-[max(20px,1.6vw)] pb-6">{detail}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
