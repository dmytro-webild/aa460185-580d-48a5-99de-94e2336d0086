import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AssembleOnClickCard from "@/components/animation/AssembleOnClickCard";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Point = { title: string };
type Readout = { label: string; value: number; suffix?: string };

type AboutParticleMastProps = {
  label?: string;
  title?: string;
  items?: Point[];
  scanLabel?: string;
  scanMeta?: string;
  readout?: Readout;
  meterValue?: number;
  meterUnit?: string;
  ariaLabel?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const defaults: Point[] = [
  { title: "Sensors sample carbon, water and soil every ten seconds" },
  { title: "Field crews verify every station against lab samples" },
  { title: "Models are checked against what the ground actually shows" },
  { title: "Reports follow the standards your auditors already use" },
  { title: "Every number traces back to a station and a timestamp" },
];

const AboutParticleMast = ({
  label = "Our approach",
  title = "Scientific Credibility for Every Acre",
  items = defaults,
  readout = { label: "Accumulated carbon balance", value: 24.6, suffix: " t" },
  meterValue,
  meterUnit,
  ariaLabel,
  className,
}: AboutParticleMastProps) => {
  const metaRef = useRef<HTMLParagraphElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const live = useInView(cardRef);
  const readoutRef = useRef<HTMLDivElement>(null);
  const readoutIn = useInView(readoutRef, { once: true, amount: 0.5 });
  const words = title.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = metaRef.current;
    if (!el || reduce || !live || meterValue === undefined) return;
    let v = meterValue;
    const id = setInterval(() => {
      v += (Math.random() - 0.5) * 0.02;
      el.textContent = `${v.toFixed(3)} ${meterUnit ?? ""}`.trim();
    }, 900);
    return () => clearInterval(id);
  }, [live, reduce, meterValue, meterUnit]);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative z-[1] bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={reduce ? "show" : "hide"}
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="flex flex-col items-start gap-5"
        >
          {label && (
            <motion.div
              variants={{ hide: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } }}
              transition={{ duration: 0.4, ease: kit.ease }}
              className="rounded-[var(--radius)] bg-accent px-1.5 py-1"
            >
              <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">{label}</p>
            </motion.div>
          )}
          <h2 className="max-w-[13em] text-[length:var(--text-h1)] [overflow-wrap:anywhere]">
            <p className="sr-only">{title}</p>
            <div aria-hidden="true">
              {words.map((word, index) => (
                <div key={index} className="-mb-[0.15em] mr-[0.24em] inline-flex overflow-hidden pb-[0.15em] last:mr-0">
                  <motion.div variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 + index * 0.03 }}>
                    {word}
                  </motion.div>
                </div>
              ))}
            </div>
          </h2>
        </motion.div>

        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-2 lg:items-start">
          <div ref={cardRef} className="relative lg:sticky lg:top-[clamp(5rem,12svh,7rem)]">
            <AssembleOnClickCard
              imageSrc="https://storage.googleapis.com/webild/users/user_3MNd9Ru0ZtjrRwFXDuhHNhyymjl/uploaded-1796433698040-biphfvc9.jpg?_wi=1"
              imageAlt="Brick home with manicured green lawn and stone retaining wall flower beds"
              caption="Lawns cut clean across Auburn, AL"
              className="aspect-square lg:aspect-auto lg:h-[min(40rem,74svh)] shadow-lg border border-border/40"
            />
          </div>

          <div className="flex flex-col gap-[var(--gap)] lg:pt-[0.5rem]">
            <ol className="flex flex-col gap-[var(--gap)]">
              {items.map((point, index) => (
                <motion.li
                  key={`${index}-${point.title}`}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.05 * (index % 3) }}
                  className="flex items-start gap-[1rem] rounded-[var(--radius-card)] bg-card p-[clamp(1.25rem,2vw,1.75rem)] text-card-foreground shadow-sm"
                >
                  <p aria-hidden="true" className="shrink-0 rounded-[var(--radius)] bg-accent px-[0.5rem] py-[0.3125rem] font-mono text-[length:var(--text-label)] leading-none text-accent-foreground">{pad(index + 1)}</p>
                  <p className="text-balance text-[length:var(--text-body)] leading-[1.25] [overflow-wrap:anywhere]">{point.title}</p>
                </motion.li>
              ))}
            </ol>
            {readout && (
              <div ref={readoutRef} className="relative">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={readoutIn || reduce ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
                  className="flex items-end justify-between gap-[1.5rem] rounded-[var(--radius-card)] bg-card p-[clamp(1.25rem,2vw,1.75rem)] text-card-foreground shadow-sm"
                >
                  <p className="max-w-[12rem] font-mono text-[length:var(--text-label)] uppercase leading-[1.3] text-muted-foreground">{readout.label}</p>
                  <NickhoOdometer
                    value={readout.value}
                    suffix={readout.suffix}
                    play={readoutIn}
                    duration={0.9}
                    delay={0.4}
                    className="whitespace-nowrap font-mono text-[length:var(--text-h3)] leading-none tracking-[-0.02em] tabular-nums"
                  />
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutParticleMast;
