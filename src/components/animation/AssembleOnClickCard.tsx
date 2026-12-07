import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type AssembleOnClickCardProps = {
  imageSrc: string;
  imageAlt: string;
  caption: string;
  className?: string;
};

export default function AssembleOnClickCard({
  imageSrc,
  imageAlt,
  caption,
  className,
}: AssembleOnClickCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[20px] bg-card text-card-foreground shadow-md transition-all select-none",
        className
      )}
    >
      <Media
        src={imageSrc}
        alt={imageAlt}
        className="h-full w-full object-cover"
      />

      {caption && (
        <div className="absolute bottom-3 left-3 z-20 max-w-[calc(100%-1.5rem)] rounded-xl bg-white/85 px-3.5 py-2 backdrop-blur-md shadow-sm border border-black/5 pointer-events-none">
          <p className="font-sans text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
}
