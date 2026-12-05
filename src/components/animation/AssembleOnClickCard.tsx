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
  const cursorRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const prevCursorRef = useRef<{ x: number; y: number } | null>(null);
  const dotsRef = useRef<Dot[]>([]);
  const gridDimRef = useRef({ cols: 120, rows: 90 });
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Fallback procedural lawn colors if image pixel data is loading or restricted
  const getFallbackColor = (gx: number, gy: number, cols: number, rows: number) => {
    const rx = gx / cols;
    const ry = gy / rows;
    const r = Math.floor(15 + 45 * Math.sin(rx * Math.PI * 2) + 20 * ry);
    const g = Math.floor(125 + 85 * Math.cos(ry * Math.PI * 2) + 40 * rx);
    const b = Math.floor(20 + 35 * Math.sin((rx + ry) * Math.PI));
    return { r, g, b };
  };

  const clearMaskCanvas = useCallback(() => {
    const maskCanvas = maskCanvasRef.current;
    if (maskCanvas) {
      const maskCtx = maskCanvas.getContext("2d");
      if (maskCtx) {
        maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
      }
    }
  }, []);

  const fillMaskCanvas = useCallback(() => {
    const maskCanvas = maskCanvasRef.current;
    if (maskCanvas) {
      const maskCtx = maskCanvas.getContext("2d");
      if (maskCtx) {
        maskCtx.fillStyle = "#ffffff";
        maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
      }
    }
  }, []);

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
    clearMaskCanvas();
  }, [clearMaskCanvas]);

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
      loadedImageRef.current = img;
      initDots(img);
    };

    img.onerror = () => {
      loadedImageRef.current = null;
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

      // Initialize or resize offscreen mask canvas
      if (!maskCanvasRef.current) {
        maskCanvasRef.current = document.createElement("canvas");
      }
      const maskCanvas = maskCanvasRef.current;
      if (maskCanvas.width !== targetCanvasWidth || maskCanvas.height !== targetCanvasHeight) {
        maskCanvas.width = targetCanvasWidth;
        maskCanvas.height = targetCanvasHeight;
      }

      const ctx = canvas.getContext("2d");
      const maskCtx = maskCanvas.getContext("2d");
      if (!ctx || !maskCtx) return;

      const now = performance.now();
      lastTimeRef.current = now;

      const dots = dotsRef.current;
      const { cols, rows } = gridDimRef.current;
      if (dots.length === 0) return;

      const cursor = cursorRef.current;
      const cursorRadius = Math.max(70, Math.min(width, height) * 0.22);
      const scaledRadius = cursorRadius * dpr;

      // Update mask canvas if cursor is active and moving
      if (cursor.active) {
        const curX = cursor.x * dpr;
        const curY = cursor.y * dpr;

        maskCtx.fillStyle = "#ffffff";
        maskCtx.strokeStyle = "#ffffff";
        maskCtx.lineWidth = scaledRadius * 2;
        maskCtx.lineCap = "round";

        if (prevCursorRef.current) {
          const prevX = prevCursorRef.current.x * dpr;
          const prevY = prevCursorRef.current.y * dpr;
          maskCtx.beginPath();
          maskCtx.moveTo(prevX, prevY);
          maskCtx.lineTo(curX, curY);
          maskCtx.stroke();
        }

        maskCtx.beginPath();
        maskCtx.arc(curX, curY, scaledRadius, 0, Math.PI * 2);
        maskCtx.fill();

        prevCursorRef.current = { x: cursor.x, y: cursor.y };
      } else {
        prevCursorRef.current = null;
      }

      let assembledCount = 0;

      // Update dot positions & check if home coordinate is inside cursor reveal radius
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const homeX = dot.homeXRatio * width;
        const homeY = dot.homeYRatio * height;

        if (cursor.active && dot.assembledProgress < 1.0) {
          const distHome = Math.hypot(homeX - cursor.x, homeY - cursor.y);
          if (distHome < cursorRadius * 1.15) {
            dot.assembledProgress = 1.0;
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

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render photorealistic image masked by maskCanvas
      const loadedImg = loadedImageRef.current;
      if (loadedImg && loadedImg.complete) {
        ctx.save();
        ctx.drawImage(maskCanvas, 0, 0);
        ctx.globalCompositeOperation = "source-in";
        ctx.drawImage(loadedImg, 0, 0, targetCanvasWidth, targetCanvasHeight);
        ctx.restore();
      }

      // Draw connecting lines between assembling frontier dots
      ctx.lineWidth = 0.7 * dpr;
      ctx.beginPath();
      const maxLinkDistSq = (width * 0.07) ** 2;
      let hasLines = false;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        if (dot.assembledProgress > 0.02 && dot.assembledProgress < 0.98) {
          if (dot.gx < cols - 1) {
            const rightDot = dots[i + 1];
            if (rightDot.assembledProgress > 0.02 && rightDot.assembledProgress < 0.98) {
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
            if (downDot && downDot.assembledProgress > 0.02 && downDot.assembledProgress < 0.98) {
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
        ctx.strokeStyle = `rgba(16, 185, 129, 0.45)`;
        ctx.stroke();
      }

      // Render unassembled dots
      const dotSize = Math.max(1.1, (width / cols) * 0.88) * dpr;
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        if (dot.assembledProgress < 0.95) {
          ctx.fillStyle = `rgb(${dot.r},${dot.g},${dot.b})`;
          ctx.fillRect(
            dot.currX * dpr - dotSize / 2,
            dot.currY * dpr - dotSize / 2,
            dotSize,
            dotSize
          );
        }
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
    prevCursorRef.current = null;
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
      clearMaskCanvas();
    } else {
      // Quick assemble remaining dots
      for (let i = 0; i < dots.length; i++) {
        dots[i].assembledProgress = 1.0;
      }
      fillMaskCanvas();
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
