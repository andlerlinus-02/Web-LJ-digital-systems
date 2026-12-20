"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { RagAssistant } from "@/components/RagAssistant";

export default function LivePopupPage() {
  const handleClose = () => {
    if (window.opener) {
      window.close();
      return;
    }
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.href = "/leistungen/ki-kundensupport";
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Schlanke App-Kopfleiste für Desktop-Popup & Mobilgerät */}
      <header className="sticky top-0 z-30 border-b border-[#d8e2f0] bg-[#0a1a3a] px-4 py-3 text-white sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded border border-[#93c5fd]/60 font-display text-xs font-bold text-white">
              LJ
            </span>
            <div>
              <p className="font-display text-sm font-bold leading-tight text-white">
                LJ Digital Systems · Live-Kundensupport
              </p>
              <p className="text-[11px] text-[#bfdbfe]">
                Sprechen Sie direkt mit unserem RAG-Assistenten (Stimme: Charon)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Schließen
          </button>
        </div>
      </header>

      {/* Responsiver Live-Bereich: Mobil 3D-Kugel oben, Desktop nebeneinander */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-5 sm:px-6 sm:py-6">
        <RagAssistant />
      </div>

      <footer className="border-t border-[#d8e2f0] bg-[#eff5fd] px-4 py-2.5 text-center text-xs text-[#52627a]">
        KI-Assistent nach EU AI Act · Antworten basieren auf unserer{" "}
        <Link
          href="/wissensbasis"
          target="_blank"
          className="font-semibold text-[#1e4db7] underline underline-offset-2"
        >
          Beispiel-Wissensbasis
        </Link>
      </footer>
    </div>
  );
}
