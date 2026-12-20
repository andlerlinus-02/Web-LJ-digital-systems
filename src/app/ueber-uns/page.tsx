import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/content";
import { StickyPageHeader } from "@/components/StickyPageHeader";

export const metadata: Metadata = {
  title: "Über uns – Linus & Jasper",
  description:
    "Persönlicher Web- und KI-Service aus dem Taunus: Lernen Sie Linus & Jasper kennen.",
};

export default function UeberUnsPage() {
  return (
    <div className="pt-16">
      <StickyPageHeader
        title="Über uns"
        tagline="Linus & Jasper – direkt vor Ort im Taunus."
        summary="Wir spielen niemandem eine große Agentur vor. Unsere Stärke ist das Gegenteil: persönlicher Kontakt, aktuelles Technik-Wissen und verständliche Lösungen zu fairen Preisen."
      />

      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden border border-[#d8e2f0] bg-white"
              >
                <div className="grid h-full sm:grid-cols-12">
                  <div className="overflow-hidden bg-[#0a1a3a] sm:col-span-5">
                    <img
                      src={member.photo}
                      alt={member.photoAlt}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="p-6 sm:col-span-7">
                    <h2 className="font-display text-2xl font-bold text-[#0f1b33]">
                      {member.name}
                    </h2>
                    <p className="mt-0.5 text-sm font-semibold text-[#1e4db7]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#52627a]">
                      {member.bio}
                    </p>
                    <div className="mt-4 border-t border-[#d8e2f0] pt-3">
                      <p className="text-xs font-semibold text-[#0f1b33]">
                        Schwerpunkt
                      </p>
                      <p className="mt-0.5 text-sm text-[#52627a]">
                        {member.focus}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-8 border-t border-[#d8e2f0] pt-10 md:grid-cols-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0f1b33]">
                Direkt vor Ort
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#52627a]">
                Wir kommen persönlich in Ihrem Betrieb im Taunus vorbei, holen
                Unterlagen ab und erklären jeden Schritt verständlich.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#0f1b33]">
                Faire Kalkulation
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#52627a]">
                Ohne teure Frankfurter Büromiete arbeiten wir deutlich günstiger
                als klassische Agenturen – bei sauberer Technik.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#0f1b33]">
                Verständliche Sprache
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#52627a]">
                Kein Fachchinesisch: Am Ende sollen Sie schlicht mehr passende
                Anfragen und spürbar weniger Routine-Arbeit haben.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-[#d8e2f0] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0f1b33]">
                Lernen wir uns kurz kennen
              </h3>
              <p className="mt-1 text-base text-[#52627a]">
                15 Minuten am Telefon oder auf einen Kaffee direkt bei Ihnen im Betrieb.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-[#1e4db7] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#102859]"
            >
              Erstgespräch vereinbaren
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
