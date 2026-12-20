import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/content";
import { ServiceAnimationStage } from "@/components/ServiceAnimationStage";
import { LiveAssistantLauncher } from "@/components/LiveAssistantLauncher";
import { HeroVideo } from "@/components/HeroVideo";

export default function HomePage() {
  return (
    <>
      {/* Kompakter Full-Bleed Hero in edlem Königsblau mit HappyWan Video-Loop */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden bg-[#0a1a3a] lg:min-h-[470px]">
        <HeroVideo />

        {/* Ruhiges Königsblau-Kontrast-Overlay für glasklare Lesbarkeit */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0a1a3a]/90 via-[#102859]/60 to-[#0a1a3a]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0a1a3a]/65 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-12 pt-24 lg:px-10 lg:pb-14 lg:pt-28">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.9rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
              Moderne Webauftritte &amp; KI-Service für Betriebe im Taunus.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Verständliche Websites, quellentreuer KI-Kundensupport und
              vorbereitete Antwort-Mails – persönlich vor Ort von Linus &amp;
              Jasper.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#102859] transition-colors duration-150 hover:bg-[#eff5fd]"
              >
                Erstgespräch vereinbaren
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/ki-assistent"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#bfdbfe] transition-colors duration-150 hover:text-white"
              >
                KI-Kundensupport live testen
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Kernbereiche im kompakten 2x2-Editorial-Raster mit animierten Grafiken */}
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-[#0f1b33] sm:text-3xl">
                Vier Bausteine für einen starken Auftritt und weniger Büroarbeit
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#52627a]">
                Einzeln buchbar oder als Gesamtpaket – mit einem festen
                Ansprechpartner direkt im Taunus.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-x-7 gap-y-8 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article key={service.slug} className="group flex flex-col">
                <Link
                  href={`/leistungen/${service.slug}`}
                  className="block overflow-hidden"
                >
                  <ServiceAnimationStage
                    slug={service.slug}
                    videoSrc={service.video}
                    imageSrc={service.image}
                    alt={service.imageAlt}
                    compact
                  />
                </Link>
                <div className="mt-3.5 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0f1b33] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#1e4db7]">
                      {service.tagline}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-[#52627a]">
                      {service.summary}
                    </p>
                  </div>
                  <div className="mt-3">
                    <Link
                      href={`/leistungen/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e4db7] transition-colors duration-150 hover:text-[#102859]"
                    >
                      {service.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Kompakter Live-RAG-Teaser */}
      <section className="bg-[#eff5fd] py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-[#0f1b33] sm:text-3xl">
                KI-Kundensupport direkt auf Beispiel-Dokumenten testen
              </h2>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-[#52627a]">
                Stellen Sie beliebige Fragen zu LJ Digital Systems, zu Linus
                &amp; Jasper oder zu unseren Paketen – und sehen Sie live, aus
                welchem Dokument jede Antwort stammt.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <LiveAssistantLauncher compact />
              <Link
                href="/wissensbasis"
                className="inline-flex items-center gap-2 rounded-md border border-[#d8e2f0] bg-white px-5 py-3 text-sm font-semibold text-[#0f1b33] transition-colors duration-150 hover:border-[#1e4db7]"
              >
                Wissensbasis ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Kompakter Königsblau-Abschluss */}
      <section className="bg-[#102859] py-10 text-white lg:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-3xl">
                Persönlich vor Ort im Taunus – fair, verständlich und ohne
                Agentur-Overhead.
              </h2>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-white/80">
                Für erste Referenzbetriebe im Taunus bieten wir einen
                Pilotkunden-Rabatt von 30–40 %.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#102859] transition-colors duration-150 hover:bg-[#eff5fd]"
              >
                Erstgespräch vereinbaren
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pakete"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#bfdbfe] transition-colors duration-150 hover:text-white"
              >
                Pakete
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
