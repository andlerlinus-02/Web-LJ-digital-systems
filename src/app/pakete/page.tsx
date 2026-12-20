import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PACKAGES } from "@/data/content";
import { StickyPageHeader } from "@/components/StickyPageHeader";
import { SavingsCalculator } from "@/components/SavingsCalculator";

export const metadata: Metadata = {
  title: "Pakete & Preise",
  description:
    "Transparente Projektpreise für Website-Redesign, RAG-Kundensupport und laufende Betreuung im Taunus – inkl. Pilotkunden-Rabatt.",
};

export default function PaketePage() {
  return (
    <div className="pt-16">
      <StickyPageHeader
        title="Pakete & Konditionen"
        tagline="Fair unterhalb klassischer Agenturen – klar kalkuliert."
        summary="Für unsere ersten Referenzbetriebe im Taunus gewähren wir einen einmaligen Pilotkunden-Rabatt von 30–40 %. Externe KI-API- und Hosting-Kosten laufen transparent direkt über Sie."
      />

      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between border p-7 ${
                  pkg.featured
                    ? "border-[#102859] bg-[#102859] text-white"
                    : "border-[#d8e2f0] bg-[#eff5fd] text-[#0f1b33]"
                }`}
              >
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      pkg.featured ? "text-[#bfdbfe]" : "text-[#1e4db7]"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold">
                    {pkg.name}
                  </h2>
                  <p className="mt-3 font-display text-3xl font-bold tracking-tight">
                    {pkg.priceRange}
                  </p>
                  <p
                    className={`mt-1 text-xs ${
                      pkg.featured ? "text-white/70" : "text-[#52627a]"
                    }`}
                  >
                    {pkg.billingNote}
                  </p>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      pkg.featured ? "text-white/85" : "text-[#2b3b59]"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm ${
                          pkg.featured ? "text-white/90" : "text-[#2b3b59]"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.featured ? "text-[#bfdbfe]" : "text-[#1e4db7]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/kontakt?paket=${pkg.id}`}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors ${
                    pkg.featured
                      ? "bg-white text-[#102859] hover:bg-[#eff5fd]"
                      : "bg-[#1e4db7] text-white hover:bg-[#102859]"
                  }`}
                >
                  {pkg.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eff5fd] py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SavingsCalculator />
        </div>
      </section>
    </div>
  );
}
