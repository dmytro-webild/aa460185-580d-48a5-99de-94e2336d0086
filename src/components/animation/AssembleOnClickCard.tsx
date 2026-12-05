import { useEffect, useRef, useState, useCallback } from "react";
import { useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type AssembleOnClickCardProps = {
  imageSrc: string;
  imageAlt: string;
  caption: string;
  className?: string;
};

type Dot = {
  gx: number;
  gy: number;
  homeXRatio: number;
  homeYRatio: number;
  scatterXRatio: number;
  scatterYRatio: number;
  driftVxRatio: number;
  driftVyRatio: number;
  currX: number;
  currY: number;
  r: number;
  g: number;
  b: number;
};

export default function AssembleOnClickCard({
  imageSrc,
  imageAlt,
  caption,
  className,
}: AssembleOnClickCardProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isAssembled, setIsAssembled] = useState(false);
  const [fadePhoto, setFadePhoto] = useState(false);

  const isAssembledRef = useRef(isAssembled);

  useEffect(() => {
    isAssembledRef.current = isAssembled;
  }, [isAssembled]);

  const progressRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const isIntersectingRef = useRef(true);
  const cursorRef = useRef({ x: 0, y: 0, active: false });
  const dotsRef = useRef<Dot[]>([]);
  const gridDimRef = useRef({ cols: 130, rows: 95 });

  // Fallback procedural lawn colors if image pixel data is restricted or loading
  const getFallbackColor = (gx: number, gy: number, cols: number, rows: number) => {
    const rx = gx / cols;
    const ry = gy / rows;
    const r = Math.floor(15 + 40 * Math.sin(rx * Math.PI * 2) + 20 * ry);
    const g = Math.floor(120 + 80 * Math.cos(ry * Math.PI * 2) + 40 * rx);
    const b = Math.floor(20 + 35 * Math.sin((rx + ry) * Math.PI));
    return { r, g, b };
  };

  const initDots = useCallback((imgElement?: HTMLImageElement) => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    // Desktop >= 12,000 dots, Mobile >= 5,000 dots
    const cols = isMobile ? 80 : 130;
    const rows = isMobile ? 65 : 95;
    gridDimRef.current = { cols, rows };

    let pixelData: Uint8ClampedArray | null = null;
    if (imgElement && imgElement.complete && imgElement.naturalWidth > 0) {
      try {
        const offCanvas = document.createElement("canvas");
        offCanvas.width = cols;
        offCanvas.height = rows;
        const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });
        if (offCtx) {
          offCtx.drawImage(imgElement, 0, 0, cols, rows);
          pixelData = offCtx.getImageData(0, 0, cols, rows).data;
        }
      } catch {
        pixelData = null;
      }
    }

    const dots: Dot[] = [];
    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < cols; gx++) {
        const homeXRatio = gx / (cols - 1);
        const homeYRatio = gy / (rows - 1);
        const scatterXRatio = 0.03 + Math.random() * 0.94;
        const scatterYRatio = 0.03 + Math.random() * 0.94;
        const driftVxRatio = (Math.random() - 0.5) * 0.0003;
        const driftVyRatio = (Math.random() - 0.5) * 0.0003;

        let r = 0;
        let g = 0;
        let b = 0;

        if (pixelData) {
          const idx = (gy * cols + gx) * 4;
          r = pixelData[idx];
          g = pixelData[idx + 1];
          b = pixelData[idx + 2];
        } else {
          const fb = getFallbackColor(gx, gy, cols, rows);
          r = fb.r;
          g = fb.g;
          b = fb.b;
        }

        dots.push({
          gx,
          gy,
          homeXRatio,
          homeYRatio,
          scatterXRatio,
          scatterYRatio,
          driftVxRatio,
          driftVyRatio,
          currX: scatterXRatio,
          currY: scatterYRatio,
          r,
          g,
          b,
        });
      }
    }
    dotsRef.current = dots;
  }, []);

  // IntersectionObserver for pausing animation when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersectingRef.current = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Image loading & pixel sampling
  useEffect(() => {
    initDots();
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    img.onload = () => {
      initDots(img);
    };

    img.onerror = () => {
      // Retain fallback dots
    };
  }, [imageSrc, initDots]);

  // Main canvas animation loop
  useEffect(() => {
    if (reduceMotion) return;

    let rafId: number;

    const render = () => {
      rafId = requestAnimationFrame(render);

      if (!isIntersectingRef.current) return;

      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetCanvasWidth = Math.floor(width * dpr);
      const targetCanvasHeight = Math.floor(height * dpr);

      if (canvas.width !== targetCanvasWidth || canvas.height !== targetCanvasHeight) {
        canvas.width = targetCanvasWidth;
        canvas.height = targetCanvasHeight;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const now = performance.now();
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      // Update progress over 1.4 seconds
      if (isAssembledRef.current) {
        if (progressRef.current < 1.0) {
          progressRef.current = Math.min(1.0, progressRef.current + dt / 1.4);
          if (progressRef.current >= 1.0) {
            setFadePhoto(true);
          }
        }
      } else {
        if (progressRef.current > 0.0) {
          progressRef.current = Math.max(0.0, progressRef.current - dt / 1.4);
        }
      }

      const p = progressRef.current;
      // Ease-out curve: 1 - (1 - t)^3
      const easeP = 1 - Math.pow(1 - p, 3);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const dots = dotsRef.current;
      const { cols, rows } = gridDimRef.current;
      if (dots.length === 0) return;

      // Update positions
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        // Drift slowly when scattered
        if (p < 0.01) {
          dot.scatterXRatio += dot.driftVxRatio;
          dot.scatterYRatio += dot.driftVyRatio;
          if (dot.scatterXRatio < 0.02 || dot.scatterXRatio > 0.98) dot.driftVxRatio *= -1;
          if (dot.scatterYRatio < 0.02 || dot.scatterYRatio > 0.98) dot.driftVyRatio *= -1;
        }

        const homeX = dot.homeXRatio * width;
        const homeY = dot.homeYRatio * height;
        const scatX = dot.scatterXRatio * width;
        const scatY = dot.scatterYRatio * height;

        let currX = scatX + (homeX - scatX) * easeP;
        let currY = scatY + (homeY - scatY) * easeP;

        // Desktop cursor hover hint
        if (!isAssembledRef.current && p < 0.1 && cursorRef.current.active) {
          const dx = currX - cursorRef.current.x;
          const dy = currY - cursorRef.current.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 130;
          if (dist < maxDist) {
            const inf = (1 - dist / maxDist) * 0.45 * (1 - p);
            currX += (homeX - currX) * inf;
            currY += (homeY - currY) * inf;
          }
        }

        dot.currX = currX;
        dot.currY = currY;
      }

      // Draw line-linking effect while dots travel
      const lineAlpha = Math.sin(p * Math.PI) * 0.4;
      if (lineAlpha > 0.015) {
        ctx.lineWidth = 0.6 * dpr;
        ctx.beginPath();
        const maxLinkDistSq = (width * 0.08) ** 2;

        for (let i = 0; i < dots.length; i++) {
          const dot = dots[i];
          if (dot.gx < cols - 1) {
            const rightDot = dots[i + 1];
            const dSq = (dot.currX - rightDot.currX) ** 2 + (dot.currY - rightDot.currY) ** 2;
            if (dSq < maxLinkDistSq) {
              ctx.moveTo(dot.currX * dpr, dot.currY * dpr);
              ctx.lineTo(rightDot.currX * dpr, rightDot.currY * dpr);
            }
          }
          if (dot.gy < rows - 1) {
            const downDot = dots[i + cols];
            if (downDot) {
              const dSq = (dot.currX - downDot.currX) ** 2 + (dot.currY - downDot.currY) ** 2;
              if (dSq < maxLinkDistSq) {
                ctx.moveTo(dot.currX * dpr, dot.currY * dpr);
                ctx.lineTo(downDot.currX * dpr, downDot.currY * dpr);
              }
            }
          }
        }
        ctx.strokeStyle = `rgba(50, 180, 80, ${lineAlpha})`;
        ctx.stroke();
      }

      // Render dots
      const dotSize = Math.max(1.1, (width / cols) * 0.85) * dpr;
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        ctx.fillStyle = `rgb(${dot.r},${dot.g},${dot.b})`;
        ctx.fillRect(
          dot.currX * dpr - dotSize / 2,
          dot.currY * dpr - dotSize / 2,
          dotSize,
          dotSize
        );
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [reduceMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    cursorRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    cursorRef.current.active = false;
  };

  const handleClick = () => {
    if (reduceMotion) {
      setIsAssembled((prev) => !prev);
      setFadePhoto((prev) => !prev);
      return;
    }

    if (isAssembled) {
      setFadePhoto(false);
      setIsAssembled(false);
    } else {
      setIsAssembled(true);
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative overflow-hidden rounded-[20px] bg-card text-card-foreground shadow-md transition-all cursor-pointer group select-none",
        className
      )}
    >
      {/* High resolution photorealistic image layer */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-400 pointer-events-none",
          fadePhoto || (reduceMotion && isAssembled) ? "opacity-100 z-10" : "opacity-0 z-0"
        )}
      />

      {/* Scattered / assembling particle dots canvas layer */}
      {!reduceMotion && (
        <canvas
          ref={canvasRef}
          className={cn(
            "absolute inset-0 h-full w-full pointer-events-none transition-opacity duration-400",
            fadePhoto ? "opacity-0 z-0" : "opacity-100 z-10"
          )}
        />
      )}

      {/* Pill label */}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-mono text-xs font-medium text-slate-800 shadow-sm backdrop-blur-md transition-opacity duration-300 pointer-events-none">
        <span
          className={cn(
            "size-2 rounded-full",
            isAssembled ? "bg-emerald-500" : "bg-emerald-600 animate-pulse"
          )}
        />
        <span>{isAssembled ? "Tap to scatter" : "Tap to assemble"}</span>
      </div>

      {/* Caption overlay */}
      <div className="absolute bottom-3 left-3 z-20 max-w-[calc(100%-140px)] rounded-xl bg-white/85 px-3.5 py-2 backdrop-blur-md shadow-sm border border-black/5 pointer-events-none">
        <p className="font-sans text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
          {caption}
        </p>
      </div>
    </div>
  );
}
