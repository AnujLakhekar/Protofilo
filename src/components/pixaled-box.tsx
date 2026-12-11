import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

// ---------------------------------------------------------------------------
// Shape Geometry Engine (Pixel-Accurate CSS clip-path + SVG Stroke Sync)
// ---------------------------------------------------------------------------

export type IrregularShape = "chamfer" | "notched" | "ticket" | "shard" | "blob" | "custom";

interface ShapeGeometry {
  clipPath?: string;
  borderRadius?: string;
  buildSvgPath?: (w: number, h: number) => string;
  getBottomContour?: (normX: number) => number;
}

const SHAPE_GEOMETRIES: Record<Exclude<IrregularShape, "custom">, ShapeGeometry> = {
  chamfer: {
    clipPath:
      "polygon(20px 0%, 100% 0%, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0% 100%, 0% 20px)",
    buildSvgPath: (w, h) =>
      `M 20 0 L ${w} 0 L ${w} ${Math.max(0, h - 20)} L ${Math.max(
        0,
        w - 20,
      )} ${h} L 0 ${h} L 0 20 Z`,
  },
  notched: {
    clipPath:
      "polygon(0% 0%, calc(100% - 36px) 0%, calc(100% - 36px) 16px, 100% 16px, 100% 100%, 24px 100%, 24px calc(100% - 14px), 0% calc(100% - 14px))",
    buildSvgPath: (w, h) =>
      `M 0 0 L ${Math.max(0, w - 36)} 0 L ${Math.max(
        0,
        w - 36,
      )} 16 L ${w} 16 L ${w} ${h} L 24 ${h} L 24 ${Math.max(
        0,
        h - 14,
      )} L 0 ${Math.max(0, h - 14)} Z`,
  },
  ticket: {
    clipPath:
      "polygon(0% 0%, 100% 0%, 100% 38%, calc(100% - 10px) 50%, 100% 62%, 100% 100%, 0% 100%, 0% 62%, 10px 50%, 0% 38%)",
    buildSvgPath: (w, h) =>
      `M 0 0 L ${w} 0 L ${w} ${h * 0.38} L ${Math.max(0, w - 10)} ${
        h * 0.5
      } L ${w} ${h * 0.62} L ${w} ${h} L 0 ${h} L 0 ${h * 0.62} L 10 ${h * 0.5} L 0 ${h * 0.38} Z`,
  },
  shard: {
    clipPath: "polygon(4% 0%, 100% 6%, 95% 100%, 0% 88%)",
    buildSvgPath: (w, h) =>
      `M ${w * 0.04} 0 L ${w} ${h * 0.06} L ${w * 0.95} ${h} L 0 ${h * 0.88} Z`,
    getBottomContour: (normX) => 0.88 + normX * 0.12,
  },
  blob: {
    borderRadius: "38px 12px 44px 16px / 22px 36px 18px 40px",
  },
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

export interface PixaledBoxContextValue {
  hues: number[];
  pixelSize: number;
  waveHeight: number;
  speed: number;
  interactive: boolean;
  shape: IrregularShape;
  pointerXRef: React.MutableRefObject<number | null>;
}

const PixaledBoxContext = createContext<PixaledBoxContextValue | null>(null);

function usePixaledBox() {
  const ctx = useContext(PixaledBoxContext);
  if (!ctx) {
    throw new Error("PixaledBox compound components must be rendered inside <PixaledBox>.");
  }
  return ctx;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hueIndex: number;
}

const DEFAULT_HUES = [280, 210, 160, 55, 25, 330, 280];

// ---------------------------------------------------------------------------
// Root Component
// ---------------------------------------------------------------------------

export interface PixaledBoxRootProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: IrregularShape;
  customClipPath?: string;
  bordered?: boolean;
  hues?: number[];
  pixelSize?: number;
  waveHeight?: number;
  speed?: number;
  interactive?: boolean;
}

function PixaledBoxRoot({
  shape = "chamfer",
  customClipPath,
  bordered = true,
  hues = DEFAULT_HUES,
  pixelSize = 4,
  waveHeight = 0.45,
  speed = 1,
  interactive = true,
  className = "",
  style,
  onMouseMove,
  onMouseLeave,
  children,
  ...props
}: PixaledBoxRootProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pointerXRef = useRef<number | null>(null);
  const [svgPath, setSvgPath] = useState("");

  const geometry = shape !== "custom" ? SHAPE_GEOMETRIES[shape] : null;
  const activeClipPath = shape === "custom" ? customClipPath : geometry?.clipPath;
  const isBlob = shape === "blob";

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !bordered || isBlob || !geometry?.buildSvgPath) {
      setSvgPath("");
      return undefined;
    }

    const updatePath = () => {
      setSvgPath(geometry.buildSvgPath!(el.clientWidth, el.clientHeight));
    };

    updatePath();
    const ro = new ResizeObserver(updatePath);
    ro.observe(el);
    return () => ro.disconnect();
  }, [bordered, isBlob, geometry]);

  const contextValue = useMemo<PixaledBoxContextValue>(
    () => ({
      hues,
      pixelSize,
      waveHeight,
      speed,
      interactive,
      shape,
      pointerXRef,
    }),
    [hues, pixelSize, waveHeight, speed, interactive, shape],
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interactive) {
      const rect = e.currentTarget.getBoundingClientRect();
      pointerXRef.current = e.clientX - rect.left;
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    pointerXRef.current = null;
    onMouseLeave?.(e);
  };

  return (
    <PixaledBoxContext.Provider value={contextValue}>
      <div
        ref={rootRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          clipPath: isBlob ? undefined : activeClipPath,
          borderRadius: isBlob ? geometry?.borderRadius : undefined,
          ...style,
        }}
        className={`relative overflow-hidden bg-card p-5 text-card-foreground shadow-sm ${
          isBlob && bordered ? "border border-border" : ""
        } ${className}`}
        {...props}
      >
        {children}

        {bordered && !isBlob && svgPath && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          >
            <path
              d={svgPath}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-border"
            />
          </svg>
        )}
      </div>
    </PixaledBoxContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Optimized Canvas Layer (Offscreen Sprite Atlas + Visibility Culling)
// ---------------------------------------------------------------------------

export interface PixaledBoxCanvasProps extends React.CanvasHTMLAttributes<HTMLCanvasElement> {
  hues?: number[];
  pixelSize?: number;
  waveHeight?: number;
  speed?: number;
  anchor?: "bottom" | "top";
}

function PixaledBoxCanvas({
  hues: propHues,
  pixelSize: propPixelSize,
  waveHeight: propWaveHeight,
  speed: propSpeed,
  anchor = "bottom",
  className = "",
  ...props
}: PixaledBoxCanvasProps) {
  const ctxValue = usePixaledBox();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const hues = propHues ?? ctxValue.hues;
  const pixelSize = propPixelSize ?? ctxValue.pixelSize;
  const waveHeight = propWaveHeight ?? ctxValue.waveHeight;
  const speed = propSpeed ?? ctxValue.speed;
  const { pointerXRef, shape } = ctxValue;

  const huesKey = hues.join(",");

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const parsedHues = huesKey ? huesKey.split(",").map(Number) : [260];

    const getGradientHue = (t: number) => {
      if (parsedHues.length === 1) return parsedHues[0];
      const scaled = t * (parsedHues.length - 1);
      const idx = Math.floor(scaled);
      const frac = scaled - idx;
      const h1 = parsedHues[idx];
      const h2 = parsedHues[Math.min(idx + 1, parsedHues.length - 1)];
      return h1 + (h2 - h1) * frac;
    };

    const HUE_BUCKETS = 64;
    const ALPHA_LEVELS = 8;
    const spriteSheet = document.createElement("canvas");
    spriteSheet.width = HUE_BUCKETS * pixelSize;
    spriteSheet.height = ALPHA_LEVELS * pixelSize;
    const sCtx = spriteSheet.getContext("2d");

    if (sCtx) {
      for (let b = 0; b < HUE_BUCKETS; b++) {
        const hue = getGradientHue(b / (HUE_BUCKETS - 1));
        for (let a = 0; a < ALPHA_LEVELS; a++) {
          const alpha = ((a + 1) / ALPHA_LEVELS) * 0.9;
          sCtx.fillStyle = `hsla(${hue}, 92%, 62%, ${alpha})`;
          sCtx.fillRect(b * pixelSize, a * pixelSize, pixelSize, pixelSize);
        }
      }
    }

    let width = 0;
    let height = 0;
    let cols = 0;
    let maxRows = 0;
    let colHueBuckets = new Uint8Array(0);
    let colCenterSwell = new Float32Array(0);
    let colFloorY = new Float32Array(0);

    const gap = 1;
    const step = pixelSize + gap;
    const contourFn = shape !== "custom" ? SHAPE_GEOMETRIES[shape]?.getBottomContour : undefined;

    const rebuildColumnLUTs = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.floor(width / step);
      maxRows = Math.floor((height * waveHeight) / step);

      colHueBuckets = new Uint8Array(cols);
      colCenterSwell = new Float32Array(cols);
      colFloorY = new Float32Array(cols);

      for (let col = 0; col < cols; col++) {
        const normX = col / Math.max(1, cols - 1);
        colHueBuckets[col] = Math.min(HUE_BUCKETS - 1, Math.floor(normX * HUE_BUCKETS));
        colCenterSwell[col] = 0.55 + 0.45 * Math.sin(normX * Math.PI);
        colFloorY[col] = anchor === "bottom" ? (contourFn ? contourFn(normX) : 1) * height : 0;
      }
    };

    rebuildColumnLUTs();
    const ro = new ResizeObserver(rebuildColumnLUTs);
    ro.observe(parent);

    let isVisible = true;
    let isTabActive = !document.hidden;
    let animationFrameId: number | null = null;

    const particles: Particle[] = [];
    let phase = 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderFrame = (advancePhase = true) => {
      ctx.clearRect(0, 0, width, height);

      if (advancePhase && !prefersReducedMotion) {
        phase += 0.025 * speed;
      }

      const pointerX = pointerXRef.current;

      for (let col = 0; col < cols; col++) {
        const normX = col / Math.max(1, cols - 1);
        const bucket = colHueBuckets[col];
        const sx = bucket * pixelSize;

        const wave1 = Math.sin(normX * 6 + phase);
        const wave2 = Math.cos(normX * 11 - phase * 1.4) * 0.5;
        const wave3 = Math.sin(normX * 3 + phase * 0.6) * 0.7;
        const combinedWave = (wave1 + wave2 + wave3 + 2.2) / 4.4;

        let pointerBoost = 0;
        if (pointerX !== null) {
          const dist = Math.abs(col * step - pointerX);
          if (dist < 80) {
            pointerBoost = (1 - dist / 80) * 0.35;
          }
        }

        const intensity = Math.min(1, combinedWave * colCenterSwell[col] + pointerBoost);
        const activeRows = Math.max(1, Math.floor(intensity * maxRows));
        const x = col * step;
        const floorY = colFloorY[col];

        const waterlineY = anchor === "bottom" ? floorY - 3 : 0;
        ctx.drawImage(
          spriteSheet,
          sx,
          (ALPHA_LEVELS - 1) * pixelSize,
          pixelSize,
          pixelSize,
          x,
          waterlineY,
          step,
          3,
        );

        for (let row = 0; row < activeRows; row++) {
          if ((col + row) % 2 !== 0) continue;

          const y = anchor === "bottom" ? floorY - 5 - row * step : 5 + row * step;
          const rowRatio = row / Math.max(1, activeRows);
          const alphaNorm = Math.max(0, 1 - Math.pow(rowRatio, 2.2) * 0.65);
          const alphaIdx = Math.min(ALPHA_LEVELS - 1, Math.floor(alphaNorm * ALPHA_LEVELS));

          ctx.drawImage(
            spriteSheet,
            sx,
            alphaIdx * pixelSize,
            pixelSize,
            pixelSize,
            x,
            y,
            pixelSize,
            pixelSize,
          );
        }

        if (
          !prefersReducedMotion &&
          intensity > 0.72 &&
          Math.random() < 0.04 &&
          particles.length < 45
        ) {
          const crestY =
            anchor === "bottom" ? floorY - 5 - activeRows * step : 5 + activeRows * step;
          particles.push({
            x,
            y: crestY,
            vx: (Math.random() - 0.5) * 0.5,
            vy: anchor === "bottom" ? -(0.35 + Math.random() * 0.7) : 0.35 + Math.random() * 0.7,
            life: 1,
            hueIndex: bucket,
          });
        }
      }

      let i = particles.length;
      while (i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.018;

        if (p.life <= 0) {
          particles[i] = particles[particles.length - 1];
          particles.pop();
          continue;
        }

        const alphaIdx = Math.min(ALPHA_LEVELS - 1, Math.max(0, Math.floor(p.life * ALPHA_LEVELS)));
        ctx.drawImage(
          spriteSheet,
          p.hueIndex * pixelSize,
          alphaIdx * pixelSize,
          pixelSize,
          pixelSize,
          p.x,
          p.y,
          pixelSize,
          pixelSize,
        );
      }
    };

    const loop = () => {
      if (!isVisible || !isTabActive) {
        animationFrameId = null;
        return;
      }
      renderFrame(true);
      animationFrameId = requestAnimationFrame(loop);
    };

    const syncLoopState = () => {
      if (isVisible && isTabActive) {
        if (prefersReducedMotion) {
          renderFrame(false);
        } else if (animationFrameId === null) {
          animationFrameId = requestAnimationFrame(loop);
        }
      } else if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncLoopState();
      },
      { threshold: 0.01 },
    );
    io.observe(parent);

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
      syncLoopState();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    syncLoopState();

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [huesKey, pixelSize, waveHeight, speed, anchor, shape, pointerXRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// Ambient Glow Layer
// ---------------------------------------------------------------------------

export interface PixaledBoxGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  hues?: number[];
}

function PixaledBoxGlow({ hues: propHues, className = "", style, ...props }: PixaledBoxGlowProps) {
  const ctxValue = usePixaledBox();
  const hues = propHues ?? ctxValue.hues;
  const huesKey = hues.join(",");

  const glowGradient = useMemo(
    () => `linear-gradient(90deg, ${hues.map((h) => `hsl(${h}, 90%, 60%)`).join(", ")})`,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [huesKey],
  );

  return (
    <div
      aria-hidden="true"
      style={{ background: glowGradient, ...style }}
      className={`pointer-events-none absolute right-4 -bottom-3 left-4 h-5 opacity-55 blur-xl ${className}`}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// Content & Typography Primitives (shadcn conventions)
// ---------------------------------------------------------------------------

function PixaledBoxContent({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`relative z-10 ${className}`} {...props} />;
}

function PixaledBoxTitle({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={`leading-none font-semibold tracking-tight ${className}`} {...props}>
      {children}
    </h3>
  );
}

function PixaledBoxDescription({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={`mt-1.5 text-sm text-muted-foreground ${className}`} {...props} />;
}

// ---------------------------------------------------------------------------
// Compound Export
// ---------------------------------------------------------------------------

export const PixaledBox = Object.assign(PixaledBoxRoot, {
  Canvas: PixaledBoxCanvas,
  Glow: PixaledBoxGlow,
  Content: PixaledBoxContent,
  Title: PixaledBoxTitle,
  Description: PixaledBoxDescription,
});