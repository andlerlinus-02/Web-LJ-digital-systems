import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { StickyPageHeader } from "@/components/StickyPageHeader";
import { SITE_INFO } from "@/data/content";

export const metadata: Metadata = {
  title: "Kontakt & Erstgespräch",
  description:
    "Vereinbaren Sie ein unverbindliches 15-Minuten-Erstgespräch mit Linus & Jasper – telefonisch oder vor Ort im Taunus.",
};

export default async function KontaktPage({
  searchParams,
}: {
  searchParams: Promise<{ paket?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="pt-16">
      <StickyPageHeader
        title="Erstgespräch vereinbaren"
        tagline="Unverbindlich · 15 Minuten am Telefon oder vor Ort im Taunus"
        summary="Wir schauen kurz gemeinsam auf Ihren aktuellen Webauftritt und klären, welcher Baustein Ihrem Betrieb am meisten bringt."
      />

      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm initialPackage={params.paket} />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="border-t border-[#d8e2f0] pt-5">
                <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                  Direkter Kontakt zu Linus &amp; Jasper
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#52627a]">
                  Keine anonyme Hotline – Sie sprechen direkt mit den beiden
                  Ansprechpartnern, die Ihr Projekt umsetzen.
                </p>
                <p className="mt-4 text-sm text-[#2b3b59]">
                  <strong>Region:</strong> {SITE_INFO.region}
                  <br />
                  <strong>E-Mail:</strong>{" "}
                  <a
                    href={`mailto:${SITE_INFO.legal.email}`}
                    className="text-[#1e4db7] underline underline-offset-4"
                  >
                    {SITE_INFO.legal.email}
                  </a>
                </p>
              </div>

              <div className="bg-[#eff5fd] p-6">
                <h3 className="font-display text-base font-bold text-[#0f1b33]">
                  Pilotkunden-Programm im Taunus
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52627a]">
                  Für unsere ersten Referenzbetriebe gewähren wir einen
                  zeitlich begrenzten Pilotkunden-Rabatt von 30–40 % im
                  Gegenzug für ehrliches Feedback und eine Referenz.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
