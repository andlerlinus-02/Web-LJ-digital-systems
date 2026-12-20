"use client";

import { useEffect, useRef } from "react";
import { Mic, PhoneOff } from "lucide-react";

export type OrbLiveState =
  | "closed"
  | "connecting"
  | "listening"
  | "thinking"
  | "speaking";

interface LiveVoiceOrbProps {
  liveState: OrbLiveState;
  audioLevelRef: React.MutableRefObject<number>;
  onToggleLive: () => void;
}

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  phase: number;
}

/**
 * Frei schwebende, rahmenlose 3D-Klangkugel ohne eckigen Kasten.
 * Farbcodiert nach Live-Zustand (Schiefer = aus, Smaragd = du sprichst,
 * Bernstein = RAG-Suche, Königsblau = Assistent spricht).
 */
export function LiveVoiceOrb({
  liveState,
  audioLevelRef,
  onToggleLive,
}: LiveVoiceOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<OrbLiveState>(liveState);

  useEffect(() => {
    stateRef.current = liveState;
  }, [liveState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const points: SpherePoint[] = [];
    const count = 220;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        phase: i * 0.37,
      });
    }

    let width = 0;
    let height = 0;
    let animId = 0;
    let smoothedLevel = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = () => {
      const st = stateRef.current;
      const rawLevel = Math.min(1, Math.max(0, audioLevelRef.current));
      audioLevelRef.current = rawLevel * 0.88;
      smoothedLevel += (rawLevel - smoothedLevel) * 0.2;

      const speed =
        st === "speaking"
          ? 0.022 + smoothedLevel * 0.032
          : st === "thinking"
            ? 0.03
            : st === "listening"
              ? 0.016 + smoothedLevel * 0.028
              : 0.008;

      if (!reducedMotion) t += speed;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const baseRadius = Math.min(width, height) * 0.34;

      // Sanfter runder Licht-Halo (kein Kasten!) + plastischer Kugelkern
      const haloRadius = baseRadius * (1.42 + smoothedLevel * 0.25);
      const halo = ctx.createRadialGradient(cx, cy, baseRadius * 0.2, cx, cy, haloRadius);
      if (st === "listening") {
        halo.addColorStop(0, "rgba(16, 185, 129, 0.26)");
        halo.addColorStop(0.6, "rgba(5, 150, 105, 0.10)");
        halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else if (st === "thinking") {
        halo.addColorStop(0, "rgba(245, 158, 11, 0.26)");
        halo.addColorStop(0.6, "rgba(217, 119, 6, 0.10)");
        halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else if (st === "speaking") {
        halo.addColorStop(0, "rgba(30, 77, 183, 0.30)");
        halo.addColorStop(0.6, "rgba(59, 130, 246, 0.12)");
        halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else {
        halo.addColorStop(0, "rgba(15, 27, 51, 0.14)");
        halo.addColorStop(0.6, "rgba(30, 77, 183, 0.06)");
        halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, haloRadius, 0, Math.PI * 2);
      ctx.fill();

      // Plastische dunkle 3D-Sphäre im Kern für starke Tiefe auf weißem Hintergrund
      const coreRadius = baseRadius * (0.94 + smoothedLevel * 0.08);
      const coreGrad = ctx.createRadialGradient(
        cx - coreRadius * 0.28,
        cy - coreRadius * 0.28,
        coreRadius * 0.1,
        cx,
        cy,
        coreRadius
      );
      if (st === "listening") {
        coreGrad.addColorStop(0, "#10b981");
        coreGrad.addColorStop(0.55, "#065f46");
        coreGrad.addColorStop(1, "#052e2b");
      } else if (st === "thinking") {
        coreGrad.addColorStop(0, "#f59e0b");
        coreGrad.addColorStop(0.55, "#92400e");
        coreGrad.addColorStop(1, "#451a03");
      } else if (st === "speaking") {
        coreGrad.addColorStop(0, "#3b82f6");
        coreGrad.addColorStop(0.55, "#163a8a");
        coreGrad.addColorStop(1, "#0a1a3a");
      } else {
        coreGrad.addColorStop(0, "#475569");
        coreGrad.addColorStop(0.55, "#1e293b");
        coreGrad.addColorStop(1, "#0f172a");
      }
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      // 3 frei schwebende 3D-Klangwellen-Ringe um die Kugel
      for (let r = 0; r < 3; r++) {
        const amp =
          st === "closed"
            ? 0.02
            : 0.08 + smoothedLevel * (st === "speaking" ? 0.34 : 0.28);
        const radiusX = baseRadius * (1.14 + r * 0.14 + Math.sin(t * 2 + r) * amp);
        const radiusY = radiusX * (0.4 + Math.cos(t * 0.9 + r) * 0.08);
        const rot = r * 1.02 + t * (r % 2 === 0 ? 0.35 : -0.28);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
        const alpha =
          st === "closed"
            ? 0.22 - r * 0.04
            : Math.min(0.85, 0.38 + smoothedLevel * 0.45);
        ctx.strokeStyle =
          st === "listening"
            ? `rgba(16, 185, 129, ${alpha})`
            : st === "thinking"
              ? `rgba(217, 119, 6, ${alpha})`
              : st === "speaking"
                ? `rgba(30, 77, 183, ${alpha})`
                : `rgba(100, 116, 139, ${alpha})`;
        ctx.lineWidth = st === "closed" ? 1.1 : 1.5 + smoothedLevel * 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // 3D-Fibonacci-Punkte über die schwebende Sphäre projizieren
      const cosY = Math.cos(t);
      const sinY = Math.sin(t);
      const cosX = Math.cos(t * 0.45);
      const sinX = Math.sin(t * 0.45);
      const fov = 340;

      const projected = points.map((p) => {
        const wave =
          st === "closed"
            ? Math.sin(p.phase + t * 1.3) * 0.025
            : Math.sin(p.phase * 1.8 + t * 4.5) *
              (0.05 + smoothedLevel * (st === "speaking" ? 0.28 : 0.22));

        const scaleR = baseRadius * (1 + wave);
        const px = p.x * scaleR;
        const py = p.y * scaleR;
        const pz = p.z * scaleR;

        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const perspective = fov / (fov + z2 + baseRadius * 0.8);
        return {
          sx: cx + x1 * perspective,
          sy: cy + y2 * perspective,
          z: z2,
          scale: perspective,
        };
      });

      projected.sort((a, b) => a.z - b.z);

      for (const pt of projected) {
        const depthNorm = (pt.z + baseRadius) / (2 * baseRadius);
        const alpha = 0.2 + depthNorm * 0.78;
        const dotSize = (1.1 + depthNorm * 2.0 + smoothedLevel * 1.0) * pt.scale;

        if (st === "listening") {
          ctx.fillStyle =
            depthNorm > 0.65
              ? `rgba(209, 250, 229, ${alpha})`
              : `rgba(52, 211, 153, ${alpha})`;
        } else if (st === "thinking") {
          ctx.fillStyle =
            depthNorm > 0.65
              ? `rgba(254, 243, 199, ${alpha})`
              : `rgba(251, 191, 36, ${alpha})`;
        } else if (st === "speaking") {
          ctx.fillStyle =
            depthNorm > 0.68
              ? `rgba(239, 246, 255, ${alpha})`
              : `rgba(147, 197, 253, ${alpha})`;
        } else {
          ctx.fillStyle =
            depthNorm > 0.68
              ? `rgba(226, 232, 240, ${alpha * 0.75})`
              : `rgba(148, 163, 184, ${alpha * 0.6})`;
        }

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(0.8, dotSize), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [audioLevelRef]);

  const isLive = liveState !== "closed";

  const centerBtnStyle =
    liveState === "listening"
      ? "border-emerald-200 bg-emerald-500/90 text-white shadow-lg shadow-emerald-500/35"
      : liveState === "thinking"
        ? "border-amber-200 bg-amber-500/90 text-white shadow-lg shadow-amber-500/30"
        : liveState === "speaking"
          ? "border-blue-200 bg-[#1e4db7] text-white shadow-lg shadow-blue-500/35"
          : "border-white/30 bg-slate-900/75 text-white/90";

  return (
    <div className="flex h-full min-h-[250px] w-full items-center justify-center sm:min-h-[320px] lg:min-h-[380px]">
      {/* Frei schwebende 3D-Klangkugel ohne Kasten oder Rahmen */}
      <button
        type="button"
        onClick={onToggleLive}
        aria-label={isLive ? "Live-Gespräch beenden" : "Live-Gespräch starten"}
        className="group relative flex h-[250px] w-full max-w-[380px] cursor-pointer items-center justify-center focus:outline-none sm:h-[320px] lg:h-[380px] lg:max-w-[420px]"
      >
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          aria-hidden="true"
        />
        <span
          className={`pointer-events-none absolute flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-200 group-hover:scale-105 ${centerBtnStyle}`}
        >
          {isLive ? (
            <PhoneOff className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Mic className="h-5 w-5" aria-hidden="true" />
          )}
        </span>
      </button>
    </div>
  );
}
