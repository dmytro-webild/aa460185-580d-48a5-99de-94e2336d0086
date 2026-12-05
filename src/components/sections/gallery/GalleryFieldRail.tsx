import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import CornerTicks from "@/components/kit/CornerTicks";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FieldItem = {
  title?: string;
  readout?: string;
  imageSrc: string;
  imageAlt?: string;
};

type GalleryFieldRailProps = {
  tag?: string;
  title?: string;
  items?: FieldItem[];
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

const defaultItems: FieldItem[] = [
  { title: "Sunlight in an old forest", readout: "Plot 12", imageSrc: photo(167698) },
  { title: "Drone over a field", readout: "0.57 ppm CH4", imageSrc: photo(2100075) },
  { title: "Oak canopy at dawn", readout: "-8.3 tCO2e", imageSrc: photo(1632790) },
  { title: "Seedling on the forest floor", readout: "24 sites", imageSrc: photo(2091409) },
  { title: "Lake shore after rain", readout: "412.6 ppm CO2", imageSrc: photo(1450082) },
  { title: "Seedling in dark soil", readout: "3.1% SOC", imageSrc: photo(1002703) },
];

const SHAPES = [
  "h-[min(50svh,30rem)] aspect-[3/4] -translate-y-[4svh]",
  "h-[min(38svh,23rem)] aspect-square translate-y-[6svh]",
  "h-[min(34svh,20rem)] aspect-[3/2] -translate-y-[2svh]",
  "h-[min(44svh,26rem)] aspect-[4/5] translate-y-[3svh]",
];

const Readout = ({ text, play, delay }: { text: string; play: boolean; delay: number }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const node = ref.current;
    const match = text.match(/^(-?)(\d+(?:\.\d+)?)(.*)$/);
    if (!node || !match || !play) return;
    const [, sign, number, unit] = match;
    const target = Number(number);
    const decimals = number.includes(".") ? number.split(".")[1].length : 0;
    const controls = animate(0, target, {
      duration: 0.9,
      delay,
      ease: [0.19, 1, 0.22, 1],
      onUpdate: (value) => {
        node.textContent = `${sign}${value.toFixed(decimals)}${unit}`;
      },
    });
    return () => controls.stop();
  }, [play, text, delay]);

  return (
    <p ref={ref} className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none tabular-nums text-accent-foreground">
      {text}
    </p>
  );
};

const FieldTile = ({ item, index }: { item: FieldItem; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const on = Boolean(reduce) || inView;

  return (
    <div ref={ref} className={cn("relative", SHAPES[index % SHAPES.length])}>
      <div aria-hidden="true" className="absolute -inset-2.5">
        <CornerTicks show={on} />
      </div>
      <div className="relative h-full w-full overflow-hidden rounded-[var(--radius-image)]">
        <motion.div
          initial={reduce ? false : { scale: 1.06 }}
          animate={on ? { scale: 1 } : undefined}
          transition={{ duration: kit.slow, ease: kit.ease, delay: 0.35 }}
          className="absolute inset-0"
        >
          <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title ?? ""} strength={0.1} className="aspect-auto h-full rounded-none" />
        </motion.div>
        {item.readout && (
          <div className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-[var(--radius)] bg-accent px-1.5 py-1">
            <Readout text={item.readout} play={on && !reduce} delay={0.5} />
          </div>
        )}
      </div>
    </div>
  );
};

const GalleryFieldRail = ({
  tag = "In the field",
  title = "The Ground Truth Behind Every Number",
  items = defaultItems,
  className,
}: GalleryFieldRailProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const words = title.split(/\s+/).filter(Boolean);

  const header = (
    <motion.div initial={reduce ? "show" : "hide"} whileInView="show" viewport={{ once: true }} className="flex flex-col items-start gap-5">
      {tag && (
        <motion.div
          variants={{ hide: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } }}
          transition={{ duration: 0.4, ease: kit.ease }}
          className="rounded-[var(--radius)] bg-accent px-1.5 py-1"
        >
          <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">{tag}</p>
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
  );

  return (
    <section aria-label={title || "In the field"} data-scene className={cn("relative overflow-x-clip bg-background pb-[var(--section-space)] text-foreground", className)}>
      <HorizontalScrollSection
        compact
        progress={false}
        header={header}
        headerClassName="w-[var(--container)] max-w-none px-0"
        trackClassName="items-center gap-[clamp(1.5rem,3vw,3rem)] px-[calc((100vw-var(--container))/2+0.75rem)] py-[6svh]"
      >
        {items.map((item, index) => (
          <FieldTile key={index} item={item} index={index} />
        ))}
      </HorizontalScrollSection>
    </section>
  );
};

export default GalleryFieldRail;
