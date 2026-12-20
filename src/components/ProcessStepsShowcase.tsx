"use client";

import { useEffect, useRef, useState } from "react";

interface StepItem {
  label: string;
  detail: string;
  image: string;
  imageAlt: string;
}

interface ProcessStepsShowcaseProps {
  title: string;
  items: StepItem[];
}

/**
 * Scroll-gestaffelter 4-Schritte-Showcase (analog zu Alpha Inspiration)
 * mit konsistenten 3:2 Charakter-Bildern von Linus & Jasper.
 */
export function ProcessStepsShowcase({
  title,
  items,
}: ProcessStepsShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      setVisibleCount(items.length);
      return;
    }

    const computeSteps = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      const enterStart = vh * 0.96;
      const enterEnd = vh * 0.55;
      const progress = Math.max(
        0,
        Math.min(1, (enterStart - rect.top) / Math.max(1, enterStart - enterEnd))
      );

      if (progress <= 0.01) return;
      const target = Math.min(
        items.length,
        Math.max(1, Math.ceil(progress * items.length))
      );
      setVisibleCount((prev) => Math.max(prev, target));
    };

    computeSteps();
    window.addEventListener("scroll", computeSteps, { passive: true });
    window.addEventListener("resize", computeSteps, { passive: true });
    return () => {
      window.removeEventListener("scroll", computeSteps);
      window.removeEventListener("resize", computeSteps);
    };
  }, [items.length]);

  return (
    <div ref={sectionRef}>
      <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0f1b33] sm:text-3xl">
        {title}
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((step, idx) => {
          const revealed = reducedMotion || idx < visibleCount;
          return (
            <div
              key={step.label}
              style={{
                transitionDelay: reducedMotion ? "0ms" : `${idx * 85}ms`,
              }}
              className={`border-t border-[#d8e2f0] pt-4 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              <div className="mb-4 overflow-hidden bg-[#0a1a3a]">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  width={600}
                  height={400}
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <p className="text-sm font-semibold text-[#1e4db7]">
                Schritt {idx + 1}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#0f1b33]">
                {step.label}
              </h3>
              <p className="mt-1.5 text-base leading-relaxed text-[#52627a]">
                {step.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
