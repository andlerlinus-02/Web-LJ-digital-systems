import type { Metadata } from "next";
import { StickyPageHeader } from "@/components/StickyPageHeader";
import { LiveAssistantLauncher } from "@/components/LiveAssistantLauncher";

export const metadata: Metadata = {
  title: "KI-Kundensupport (Live-RAG-Demo)",
  description:
    "Starten Sie den quellentreuen Gemini-Live-Kundensupport von LJ Digital Systems in einem separaten Fenster.",
};

export default function KiAssistentPage() {
  return (
    <div className="pt-16">
      <StickyPageHeader
        title="KI-Kundensupport testen"
        tagline="Live-Demo mit Gemini Live & RAG im eigenen Fenster"
        summary="Öffnen Sie das separate Live-Fenster über den Button unten und sprechen Sie direkt mit unserem Assistenten über Leistungen, Linus & Jasper oder unsere Pakete."
      />

      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <LiveAssistantLauncher />
        </div>
      </section>
    </div>
  );
}
