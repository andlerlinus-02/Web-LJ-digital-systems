import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/content";
import { StickyPageHeader } from "@/components/StickyPageHeader";
import { ServiceAnimationStage } from "@/components/ServiceAnimationStage";
import { ProcessStepsShowcase } from "@/components/ProcessStepsShowcase";
import { LiveAssistantLauncher } from "@/components/LiveAssistantLauncher";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="pt-16">
      <StickyPageHeader
        title={service.title}
        tagline={service.tagline}
        summary={service.summary}
      />

      {/* Animierte Grafik zum jeweiligen Kernbereich (Nano Banana 3 + HappyWan) */}
      <section className="bg-white py-6 lg:py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ServiceAnimationStage
            slug={service.slug}
            videoSrc={service.video}
            imageSrc={service.image}
            alt={service.imageAlt}
          />
        </div>
      </section>

      {/* 4 Kernpunkte im ruhigen Linien-Raster */}
      <section className="bg-[#eff5fd] py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#0f1b33] sm:text-3xl">
              {service.sectionTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#52627a]">
              {service.sectionLead}
            </p>
          </div>

          <div className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-4">
            {service.highlights.map((item) => (
              <div key={item.title} className="border-t border-[#1e4db7]/25 pt-4">
                <h3 className="font-display text-lg font-bold text-[#0f1b33]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#52627a]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Auf der KI-Kundensupport-Seite: Moderner Grafik-Button für separates Live-Fenster */}
      {service.slug === "ki-kundensupport" && (
        <section id="live-demo" className="bg-white py-8 lg:py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-5 max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0f1b33] sm:text-3xl">
                Live ausprobieren: Mit unserem KI-Assistenten sprechen
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#52627a]">
                Starten Sie unseren Live-Sprachassistenten in einem eigenen
                Fenster – am Desktop direkt neben dieser Seite oder mobil im
                Vollbild.
              </p>
            </div>
            <LiveAssistantLauncher />
          </div>
        </section>
      )}

      {/* 4 Schritte mit Foto-Slots für Linus & Jasper */}
      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ProcessStepsShowcase
            title={service.stepsTitle}
            items={service.steps}
          />

          <div className="mt-10 flex flex-col gap-4 border-t border-[#d8e2f0] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0f1b33]">
                Interessant für Ihren Betrieb im Taunus?
              </h3>
              <p className="mt-1 text-base text-[#52627a]">
                Lassen Sie uns in 15 Minuten unverbindlich klären, was am meisten bringt.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-[#1e4db7] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#163a8a]"
            >
              Erstgespräch vereinbaren
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Querverweise auf die anderen 3 Kernbereiche */}
          <div className="mt-10 border-t border-[#d8e2f0] pt-7">
            <h3 className="text-sm font-semibold text-[#52627a]">
              Weitere Kernbereiche
            </h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-3">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/leistungen/${other.slug}`}
                  className="group border-t border-[#d8e2f0] pt-3"
                >
                  <p className="font-display text-base font-bold text-[#0f1b33] transition-colors duration-150 group-hover:text-[#1e4db7]">
                    {other.title}
                  </p>
                  <p className="mt-1 text-sm text-[#52627a]">{other.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
