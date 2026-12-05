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
  assembledProgress: number; // 0 (scattered) -> 1 (assembled in home position)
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

  const [fadePhoto, setFadePhoto] = useState(false);
  const [assemblyPercent, setAssemblyPercent] = useState(0);

  const lastTimeRef = useRef<number | null>(null);
  const isIntersectingRef = useRef(true);
  const cursorRef = useRef({ x: 0, y: 0, active: false });
  const dotsRef = useRef<Dot[]>([]);
  const gridDimRef = useRef({ cols: 120, rows: 90 });

  // Fallback procedural lawn colors if image pixel data is loading or restricted
  const getFallbackColor = (gx: number, gy: number, cols: number, rows: number) => {
    const rx = gx / cols;
    const ry = gy / rows;
    const r = Math.floor(15 + 45 * Math.sin(rx * Math.PI * 2) + 20 * ry);
    const g = Math.floor(125 + 85 * Math.cos(ry * Math.PI * 2) + 40 * rx);
    const b = Math.floor(20 + 35 * Math.sin((rx + ry) * Math.PI));
    return { r, g, b };
  };

  const initDots = useCallback((imgElement?: HTMLImageElement) => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const cols = isMobile ? 70 : 120;
    const rows = isMobile ? 52 : 90;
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
        const scatterXRatio = 0.02 + Math.random() * 0.96;
        const scatterYRatio = 0.02 + Math.random() * 0.96;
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
          assembledProgress: 0,
          r,
          g,
          b,
        });
      }
    }
    dotsRef.current = dots;
    setAssemblyPercent(0);
    setFadePhoto(false);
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
    let lastPercentUpdate = 0;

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

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const dots = dotsRef.current;
      const { cols, rows } = gridDimRef.current;
      if (dots.length === 0) return;

      const cursor = cursorRef.current;
      const cursorRadius = Math.max(90, Math.min(width, height) * 0.24);

      let assembledCount = 0;

      // Update dot positions & assembly states based on cursor movement
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        const homeX = dot.homeXRatio * width;
        const homeY = dot.homeYRatio * height;

        // Check cursor distance if cursor is active over the card
        if (cursor.active && dot.assembledProgress < 1.0) {
          const scatX = dot.scatterXRatio * width;
          const scatY = dot.scatterYRatio * height;

          const easeP = 1 - Math.pow(1 - dot.assembledProgress, 3);
          const currentPosX = scatX + (homeX - scatX) * easeP;
          const currentPosY = scatY + (homeY - scatY) * easeP;

          const distHome = Math.hypot(homeX - cursor.x, homeY - cursor.y);
          const distCurr = Math.hypot(currentPosX - cursor.x, currentPosY - cursor.y);
          const minDist = Math.min(distHome, distCurr);

          if (minDist < cursorRadius) {
            const intensity = 1 - minDist / cursorRadius;
            dot.assembledProgress = Math.min(1.0, dot.assembledProgress + dt * (2.2 + intensity * 4.5));
          }
        }

        if (dot.assembledProgress >= 0.95) {
          assembledCount++;
        }

        // Ambient drift for un-assembled dots
        if (dot.assembledProgress < 0.05) {
          dot.scatterXRatio += dot.driftVxRatio;
          dot.scatterYRatio += dot.driftVyRatio;
          if (dot.scatterXRatio < 0.02 || dot.scatterXRatio > 0.98) dot.driftVxRatio *= -1;
          if (dot.scatterYRatio < 0.02 || dot.scatterYRatio > 0.98) dot.driftVyRatio *= -1;
        }

        const easeP = 1 - Math.pow(1 - dot.assembledProgress, 3);
        const scatX = dot.scatterXRatio * width;
        const scatY = dot.scatterYRatio * height;

        dot.currX = scatX + (homeX - scatX) * easeP;
        dot.currY = scatY + (homeY - scatY) * easeP;
      }

      const ratio = assembledCount / dots.length;
      const currentPct = Math.round(ratio * 100);

      if (now - lastPercentUpdate > 100) {
        lastPercentUpdate = now;
        setAssemblyPercent(currentPct);
      }

      if (ratio >= 0.94) {
        setFadePhoto(true);
      }

      // Draw connecting lines between forming/assembling dots
      ctx.lineWidth = 0.7 * dpr;
      ctx.beginPath();
      const maxLinkDistSq = (width * 0.07) ** 2;
      let hasLines = false;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        if (dot.assembledProgress > 0.02 && dot.assembledProgress < 0.98) {
          if (dot.gx < cols - 1) {
            const rightDot = dots[i + 1];
            if (rightDot.assembledProgress > 0.02) {
              const dSq = (dot.currX - rightDot.currX) ** 2 + (dot.currY - rightDot.currY) ** 2;
              if (dSq < maxLinkDistSq) {
                ctx.moveTo(dot.currX * dpr, dot.currY * dpr);
                ctx.lineTo(rightDot.currX * dpr, rightDot.currY * dpr);
                hasLines = true;
              }
            }
          }
          if (dot.gy < rows - 1) {
            const downDot = dots[i + cols];
            if (downDot && downDot.assembledProgress > 0.02) {
              const dSq = (dot.currX - downDot.currX) ** 2 + (dot.currY - downDot.currY) ** 2;
              if (dSq < maxLinkDistSq) {
                ctx.moveTo(dot.currX * dpr, dot.currY * dpr);
                ctx.lineTo(downDot.currX * dpr, downDot.currY * dpr);
                hasLines = true;
              }
            }
          }
        }
      }

      if (hasLines) {
        ctx.strokeStyle = `rgba(16, 185, 129, 0.35)`;
        ctx.stroke();
      }

      // Render dots
      const dotSize = Math.max(1.1, (width / cols) * 0.88) * dpr;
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

  const updateCursorPosition = (clientX: number, clientY: number, target: HTMLDivElement) => {
    const rect = target.getBoundingClientRect();
    cursorRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
      active: true,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updateCursorPosition(e.clientX, e.clientY, e.currentTarget);
  };

  const handlePointerLeave = () => {
    cursorRef.current.active = false;
  };

  const handleResetOrCreate = () => {
    if (reduceMotion) return;
    const dots = dotsRef.current;
    if (fadePhoto || assemblyPercent >= 90) {
      // Reset back to scattered state so user can re-assemble
      for (let i = 0; i < dots.length; i++) {
        dots[i].assembledProgress = 0;
        dots[i].scatterXRatio = 0.02 + Math.random() * 0.96;
        dots[i].scatterYRatio = 0.02 + Math.random() * 0.96;
      }
      setFadePhoto(false);
      setAssemblyPercent(0);
    } else {
      // Quick assemble remaining dots
      for (let i = 0; i < dots.length; i++) {
        dots[i].assembledProgress = 1.0;
      }
      setFadePhoto(true);
      setAssemblyPercent(100);
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleResetOrCreate}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative overflow-hidden rounded-[20px] bg-card text-card-foreground shadow-md transition-all cursor-crosshair group select-none",
        className
      )}
    >
      {/* High resolution photorealistic image layer */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-500 pointer-events-none",
          fadePhoto || reduceMotion ? "opacity-100 z-10" : "opacity-0 z-0"
        )}
      />

      {/* Scattered / assembling particle dots canvas layer */}
      {!reduceMotion && (
        <canvas
          ref={canvasRef}
          className={cn(
            "absolute inset-0 h-full w-full pointer-events-none transition-opacity duration-500",
            fadePhoto ? "opacity-0 z-0" : "opacity-100 z-10"
          )}
        />
      )}

      {/* Pill label */}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-mono text-xs font-medium text-slate-800 shadow-sm backdrop-blur-md transition-all duration-300 pointer-events-none">
        <span
          className={cn(
            "size-2 rounded-full transition-colors",
            fadePhoto || assemblyPercent >= 95
              ? "bg-emerald-500"
              : assemblyPercent > 0
              ? "bg-emerald-400 animate-pulse"
              : "bg-emerald-600 animate-ping"
          )}
        />
        <span>
          {fadePhoto || assemblyPercent >= 95
            ? "100% Assembled • Click to scatter"
            : assemblyPercent > 0
            ? `Assembling ${assemblyPercent}% • Sweep cursor`
            : "Move cursor to assemble"}
        </span>
      </div>

      {/* Caption overlay */}
      <div className="absolute bottom-3 left-3 z-20 max-w-[calc(100%-150px)] sm:max-w-[calc(100%-180px)] rounded-xl bg-white/85 px-3.5 py-2 backdrop-blur-md shadow-sm border border-black/5 pointer-events-none">
        <p className="font-sans text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
          {caption}
        </p>
      </div>
    </div>
  );
}
