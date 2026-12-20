import type { Metadata } from "next";
import Link from "next/link";
import { StickyPageHeader } from "@/components/StickyPageHeader";

export const metadata: Metadata = {
  title: "KI-Transparenz",
  description:
    "Transparente Informationen zum Einsatz von Künstlicher Intelligenz auf dieser Website (EU AI Act).",
};

export default function KiTransparenzPage() {
  return (
    <div className="pt-16">
      <StickyPageHeader
        title="KI-Transparenz"
        tagline="Offener Umgang mit Künstlicher Intelligenz (EU AI Act)"
      />
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="space-y-6 text-base leading-relaxed text-[#2b3b59]">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                1. KI-Kundensupport (RAG-Demo)
              </h2>
              <p className="mt-2">
                Der interaktive Chat-Assistent auf dieser Website arbeitet mit
                Retrieval-Augmented Generation (RAG) und ist eindeutig als KI
                gekennzeichnet. Antworten basieren ausschließlich auf der
                öffentlich einsehbaren{" "}
                <Link
                  href="/wissensbasis"
                  className="text-[#1e4db7] underline underline-offset-4"
                >
                  Beispiel-Wissensbasis
                </Link>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                2. Redaktionelle Visuals &amp; Animationen
              </h2>
              <p className="mt-2">
                Für abstrakte, architektonische Hintergrundgrafiken und ruhige
                Bewegtbild-Loops können KI-Modelle (wie Nano Banana 3 und
                HappyWan über OpenRouter) eingesetzt werden. Dabei werden keine
                realen Personen synthetisch erzeugt; echte Teamfotos von Linus
                &amp; Jasper werden separat ergänzt.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                3. Keine Rechtsberatung
              </h2>
              <p className="mt-2">
                Unsere Leistungen umfassen die saubere technische Umsetzung –
                sie ersetzen keine rechtliche Prüfung durch eine Anwaltskanzlei
                oder einen Datenschutzbeauftragten.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
