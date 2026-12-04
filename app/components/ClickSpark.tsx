"use client";

import { useEffect, useRef, useCallback } from "react";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/use-media-query";

interface Spark {
  id: number;
  x: number;
  y: number;
  angle: number;
  startTime: number;
}

interface ClickSparkProps {
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  easing?: "linear" | "ease-in" | "ease-out" | "ease-in-out";
  extraScale?: number;
}

export default function ClickSpark({
  sparkColor = "#ffffff",
  sparkSize = 32,
  sparkRadius = 70,
  sparkCount = 12,
  duration = 650,
  easing = "ease-out",
  extraScale = 1,
}: ClickSparkProps) {
  const finePointer = useMediaQuery("(pointer: fine)", false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !prefersReducedMotion;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef<number>(0);
  const runningRef = useRef(false);
  const nextIdRef = useRef(0);

  const easingFn = useCallback(
    (t: number): number => {
      switch (easing) {
        case "ease-in":
          return t * t;
        case "ease-out":
          return t * (2 - t);
        case "ease-in-out":
          return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        default:
          return t;
      }
    },
    [easing],
  );

  const startLoop = useCallback(() => {
    if (runningRef.current) return;
    runningRef.current = true;

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        runningRef.current = false;
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        runningRef.current = false;
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = performance.now();
      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.startTime;
        if (elapsed >= duration) return false;

        const progress = elapsed / duration;
        const eased = easingFn(progress);

        const dist = eased * sparkRadius * extraScale;
        const sx = spark.x + dist * Math.cos(spark.angle);
        const sy = spark.y + dist * Math.sin(spark.angle);
        const alpha = 1 - eased;
        const size = sparkSize * (1 - eased * 0.5);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = sparkColor;
        ctx.lineWidth = size * 0.15;
        ctx.lineCap = "round";

        const tailX = spark.x + dist * 0.6 * Math.cos(spark.angle);
        const tailY = spark.y + dist * 0.6 * Math.sin(spark.angle);
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, sy, size * 0.12, 0, Math.PI * 2);
        ctx.fillStyle = sparkColor;
        ctx.fill();

        ctx.restore();
        return true;
      });

      if (sparksRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        runningRef.current = false;
      }
    };

    rafRef.current = requestAnimationFrame(draw);
  }, [duration, easingFn, extraScale, sparkColor, sparkRadius, sparkSize]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const vv = window.visualViewport;
      canvas.width = vv?.width ?? window.innerWidth;
      canvas.height = vv?.height ?? window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    window.visualViewport?.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.visualViewport?.removeEventListener("resize", resize);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const handleClick = (e: MouseEvent) => {
      const angleStep = (2 * Math.PI) / sparkCount;
      const now = performance.now();
      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          id: nextIdRef.current++,
          x: e.clientX,
          y: e.clientY,
          angle: i * angleStep,
          startTime: now,
        });
      }
      startLoop();
    };
    window.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
    };
  }, [sparkCount, enabled, startLoop]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      aria-hidden="true"
    />
  );
}
