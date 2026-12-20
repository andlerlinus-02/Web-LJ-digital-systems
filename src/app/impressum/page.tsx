import type { Metadata } from "next";
import { SITE_INFO } from "@/data/content";
import { StickyPageHeader } from "@/components/StickyPageHeader";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Angaben gemäß § 5 DDG für LJ Digital Systems (Linus & Jasper – Entwurf mit Platzhaltern).",
};

export default function ImpressumPage() {
  const { legal } = SITE_INFO;

  return (
    <div className="pt-16">
      <StickyPageHeader
        title="Impressum"
        tagline="Entwurf mit Platzhaltern (Projekt in Gründung)"
      />
      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="mb-8 border border-[#d8e2f0] bg-[#eff5fd] p-4 text-sm text-[#2b3b59]">
            <strong>Hinweis zum Entwurfsstand:</strong> Die in eckigen Klammern
            markierten Angaben dienen aktuell als Platzhalter bis zur offiziellen
            Gewerbeanmeldung und werden vor dem öffentlichen Produktivstart
            vervollständigt.
          </div>

          <div className="space-y-6 text-base leading-relaxed text-[#2b3b59]">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                Angaben gemäß § 5 DDG
              </h2>
              <p className="mt-3">
                {legal.legalName}
                <br />
                {legal.address.street}
                <br />
                {legal.address.zipCity}
                <br />
                {legal.address.country}
              </p>
              <p className="mt-3">
                <strong>Verantwortliche Ansprechpartner / Vertreten durch:</strong>
                <br />
                {legal.managingDirector}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                Kontakt
              </h2>
              <p className="mt-3">
                Telefon: {legal.phone}
                <br />
                E-Mail:{" "}
                <a
                  href={`mailto:${legal.email}`}
                  className="text-[#1e4db7] underline underline-offset-4"
                >
                  {legal.email}
                </a>
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                Registereintrag &amp; Umsatzsteuer
              </h2>
              <p className="mt-3">{legal.registerNote}</p>
              <p className="mt-2">{legal.vatNote}</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
              </h2>
              <p className="mt-3">
                {legal.managingDirector}
                <br />
                {legal.address.street}
                <br />
                {legal.address.zipCity}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                Verbraucherstreitbeilegung
              </h2>
              <p className="mt-3">
                Wir sind weder bereit noch verpflichtet, an Streitbeilegungsverfahren
                vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
