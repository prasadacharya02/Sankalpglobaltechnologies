"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  depth: number;
};

/**
 * Lightweight canvas particle field with pointer parallax.
 * - Sprite-based glow (no per-frame shadowBlur)
 * - Pauses when offscreen or when the tab is hidden
 * - Single static frame for reduced-motion users
 */
export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const parent = canvas.parentElement ?? canvas;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let frame = 0;
    let running = true;
    let lastTime = 0;
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    // Pre-render a soft lime glow sprite.
    const sprite = document.createElement("canvas");
    sprite.width = 64;
    sprite.height = 64;
    const spriteContext = sprite.getContext("2d");
    if (spriteContext) {
      const gradient = spriteContext.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(226,255,168,0.95)");
      gradient.addColorStop(0.28, "rgba(201,255,61,0.55)");
      gradient.addColorStop(1, "rgba(201,255,61,0)");
      spriteContext.fillStyle = gradient;
      spriteContext.fillRect(0, 0, 64, 64);
    }

    const isSmall = () => window.innerWidth < 768;

    const createParticles = () => {
      const density = isSmall() ? 26000 : 15000;
      const count = Math.min(isSmall() ? 36 : 90, Math.round((width * height) / density));
      particles = Array.from({ length: count }, () => {
        const depth = 0.35 + Math.random() * 0.65;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.09 * depth,
          vy: -(0.05 + Math.random() * 0.11) * depth,
          radius: (0.6 + Math.random() * 1.9) * depth,
          alpha: 0.18 + Math.random() * 0.55,
          depth,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      if (reducedMotion) draw(0, true);
    };

    const draw = (delta: number, staticFrame = false) => {
      context.clearRect(0, 0, width, height);

      // Ease pointer offset so the field drifts rather than snaps.
      pointer.x += (target.x - pointer.x) * 0.045;
      pointer.y += (target.y - pointer.y) * 0.045;

      for (const particle of particles) {
        if (!staticFrame) {
          particle.x += particle.vx * delta * 0.06;
          particle.y += particle.vy * delta * 0.06;
          if (particle.y < -20) {
            particle.y = height + 20;
            particle.x = Math.random() * width;
          }
          if (particle.x < -20) particle.x = width + 20;
          if (particle.x > width + 20) particle.x = -20;
        }

        const x = particle.x + pointer.x * 34 * particle.depth;
        const y = particle.y + pointer.y * 26 * particle.depth;
        const size = particle.radius * 9;

        context.globalAlpha = particle.alpha;
        context.drawImage(sprite, x - size / 2, y - size / 2, size, size);
      }

      context.globalAlpha = 1;
    };

    const tick = (time: number) => {
      if (!running) return;
      const delta = lastTime ? Math.min((time - lastTime) / 16.666, 2.5) : 1;
      lastTime = time;
      draw(delta);
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running && frame) return;
      running = true;
      lastTime = 0;
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!reducedMotion && !frame) start();
    });
    resizeObserver.observe(parent);

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0 },
    );
    visibility.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("visibilitychange", onVisibilityChange);
      start();
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      role="presentation"
    />
  );
}
