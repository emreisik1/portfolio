"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

const PARTICLE_COUNT = 150;
const LINK_DISTANCE = 250;
const WORLD_MULTIPLIER = 6; // world height = viewport * 6

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef({ w: 0, h: 0, worldH: 0, dpr: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rand = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const worldH = h * WORLD_MULTIPLIER;
      sizeRef.current = { w, h, worldH, dpr };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      const { w, worldH } = sizeRef.current;
      particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: rand(0, w),
        y: rand(0, worldH),
        vx: rand(-0.15, 0.15),
        vy: rand(-0.15, 0.15),
        r: rand(1.2, 2.6),
      }));
    };

    const draw = () => {
      const { w, h, worldH } = sizeRef.current;
      const scrollY = window.scrollY || 0;
      // Map page scroll (0..docHeight-h) into world offset (0..worldH-h).
      const docHeight = Math.max(
        document.documentElement.scrollHeight - h,
        1,
      );
      const scrollRatio = Math.min(Math.max(scrollY / docHeight, 0), 1);
      const offsetY = scrollRatio * (worldH - h);

      ctx.clearRect(0, 0, w, h);

      const particles = particlesRef.current;

      // Update positions.
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x += w;
        else if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += worldH;
        else if (p.y > worldH) p.y -= worldH;
      }

      // Links.
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ay = a.y - offsetY;
        if (ay < -LINK_DISTANCE || ay > h + LINK_DISTANCE) continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const by = b.y - offsetY;
          if (by < -LINK_DISTANCE || by > h + LINK_DISTANCE) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DISTANCE) {
            const alpha = 1 - dist / LINK_DISTANCE;
            ctx.strokeStyle = `rgba(34, 197, 94, ${alpha * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(a.x, ay);
            ctx.lineTo(b.x, by);
            ctx.stroke();
          }
        }
      }

      // Dots.
      for (const p of particles) {
        const py = p.y - offsetY;
        if (py < -10 || py > h + 10) continue;
        ctx.fillStyle = "rgba(34, 197, 94, 0.75)";
        ctx.beginPath();
        ctx.arc(p.x, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    seed();
    rafRef.current = requestAnimationFrame(draw);

    const onResize = () => {
      resize();
      seed();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #ecfdf5 0%, #f0fdf4 55%, #dcfce7 100%)",
      }}
    >
      {/* Decorative orbs. */}
      <div className="orb-1 absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="orb-2 absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-green-200/50 blur-3xl" />
      <div className="orb-3 absolute bottom-0 left-1/4 h-[24rem] w-[24rem] rounded-full bg-emerald-100/60 blur-3xl" />

      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
