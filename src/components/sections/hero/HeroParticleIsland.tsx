import { motion, useReducedMotion } from "motion/react";
import AssembleOnClickCard from "@/components/animation/AssembleOnClickCard";
import { useKitMotion } from "@/components/kit/kitMotion";

type Button = { text: string; href: string };

type HeroParticleIslandProps = {
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  readoutValue?: number;
  readoutUnit?: string;
  readoutCaption?: string;
  scrollHint?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
};

const HeroParticleIsland = ({
  title = "Auburn's Premier Grass Mowing & Lawn Cutting Specialists",
  description = "Pro Lawns Inc brings 33 years of dedicated, precision lawn mowing, grass cutting, and sharp edge trimming to residential and commercial properties across Auburn, AL.",
  primaryButton = { text: "Request Mowing Quote", href: "#contact" },
  secondaryButton = { text: "Call (334) 821-5296", href: "tel:3348215296" },
  readoutValue = 33,
  introDelay = 0.2,
  ariaLabel,
  className,
  imageSrc = "https://storage.googleapis.com/webild/users/user_3MNd9Ru0ZtjrRwFXDuhHNhyymjl/uploaded-1796433698039-tihkwubp.jpg",
  imageAlt = "Lush mowed green lawn path with vibrant flower beds",
  imageCaption = "Interactive Lawn View • Sweep cursor to assemble",
}: HeroParticleIslandProps) => {
  const reduce = Boolean(useReducedMotion());
  const { ease } = useKitMotion();
  const words = title.split(/\s+/).filter(Boolean);

  const rise = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 16 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={`relative z-[1] bg-background text-foreground py-[clamp(3.5rem,8svh,5.5rem)] min-h-[clamp(38rem,90svh,52rem)] flex flex-col justify-center ${className ?? ""}`}
    >
      {/* Light background subtle gradient ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,color-mix(in_srgb,var(--accent)_15%,transparent),transparent)]"
      />

      <div className="relative mx-auto w-[var(--container)] flex flex-col gap-8 lg:gap-12">
        {/* Main Grid: Text on Left, Interactive Assemble Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-6 flex flex-col items-start gap-4 lg:gap-6">
            
            {/* Tag Badge */}
            <motion.div {...rise(introDelay)} className="inline-flex items-center gap-2 rounded-full bg-emerald-100/90 border border-emerald-300/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="size-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-950">
                Est. 1990 • Auburn, AL Mowing Experts
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 aria-label={title} className="text-[length:var(--text-display)] font-heading leading-[0.98] tracking-[-0.03em] text-foreground text-balance">
              {words.map((word, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top ${i < words.length - 1 ? "mr-[0.24em]" : ""}`}
                >
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease, delay: introDelay + i * 0.04 }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Description */}
            {description && (
              <motion.p
                {...rise(introDelay + 0.35)}
                className="max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground"
              >
                {description}
              </motion.p>
            )}

            {/* CTAs */}
            <motion.div {...rise(introDelay + 0.45)} className="flex flex-wrap items-center gap-3 pt-2">
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary gap-2.5">
                  <span className="btn-label">{primaryButton.text}</span>
                  <div aria-hidden="true" className="grid size-5 place-items-center rounded bg-emerald-900 text-white">
                    <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4.5 2.5 8 6l-3.5 3.5" />
                    </svg>
                  </div>
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  <span className="btn-label">{secondaryButton.text}</span>
                </a>
              )}
            </motion.div>

            {/* Stat Highlights */}
            <motion.div {...rise(introDelay + 0.55)} className="grid grid-cols-3 gap-4 pt-4 border-t border-border/80 w-full max-w-lg mt-2">
              <div>
                <p className="font-mono text-2xl font-bold text-foreground leading-none">{readoutValue}+</p>
                <p className="font-sans text-xs text-muted-foreground mt-1 uppercase tracking-wide font-medium">Years in Auburn</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-foreground leading-none">1,000+</p>
                <p className="font-sans text-xs text-muted-foreground mt-1 uppercase tracking-wide font-medium">Lawns Cut</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-foreground leading-none">100%</p>
                <p className="font-sans text-xs text-muted-foreground mt-1 uppercase tracking-wide font-medium">Grass Mowing</p>
              </div>
            </motion.div>
          </div>

          {/* Right Hero Interactive "Assemble on Click" Component */}
          <div className="lg:col-span-6 w-full">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: introDelay + 0.2 }}
              className="relative w-full"
            >
              <AssembleOnClickCard
                imageSrc={imageSrc}
                imageAlt={imageAlt}
                caption={imageCaption}
                className="w-full aspect-[4/3] lg:aspect-[4/3] min-h-[18rem] sm:min-h-[22rem] lg:min-h-[28rem] shadow-xl border border-border"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroParticleIsland;
