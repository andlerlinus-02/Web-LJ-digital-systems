import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KNOWLEDGE_BASE } from "@/data/knowledge-base";
import { StickyPageHeader } from "@/components/StickyPageHeader";

export const metadata: Metadata = {
  title: "Beispiel-Wissensbasis (RAG)",
  description:
    "Die 2-seitige Beispiel-Wissensbasis von LJ Digital Systems, auf die unser KI-Kundensupport in Echtzeit zugreift.",
};

export default function WissensbasisPage() {
  return (
    <div className="pt-16">
      <StickyPageHeader
        title="Beispiel-Wissensbasis"
        tagline={`${KNOWLEDGE_BASE.length} strukturierte Dokumente für die Live-RAG-Demo`}
        summary="Auf genau diese Texte greift unser KI-Kundensupport in Echtzeit zu. In Ihrem Betrieb ersetzen wir diesen Beispieltext durch Ihre echten FAQs, Preislisten und Handbücher."
      />

      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="space-y-8">
            {KNOWLEDGE_BASE.map((doc, idx) => (
              <article
                key={doc.id}
                id={doc.id}
                className="border-t border-[#d8e2f0] pt-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52627a]">
                  <span className="font-semibold text-[#1e4db7]">
                    Dokument 0{idx + 1} · {doc.category}
                  </span>
                  <span>Stand: {doc.updatedAt}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0f1b33]">
                  {doc.title}
                </h2>
                <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-[#2b3b59]">
                  {doc.content}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#d8e2f0] pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xl font-bold text-[#0f1b33]">
                Direkt ausprobieren?
              </p>
              <p className="mt-1 text-base text-[#52627a]">
                Stellen Sie dem KI-Assistenten eine Frage zu diesen Dokumenten.
              </p>
            </div>
            <Link
              href="/ki-assistent"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#1e4db7] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#102859]"
            >
              Zum KI-Assistenten
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
