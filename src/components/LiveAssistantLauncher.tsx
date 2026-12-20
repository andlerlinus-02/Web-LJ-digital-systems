"use client";

import { ArrowUpRight } from "lucide-react";

interface LiveAssistantLauncherProps {
  compact?: boolean;
}

/**
 * Moderner Grafik-Button zum Starten des Live-Kundensupports im separaten Browserfenster.
 * - Desktop: Öffnet ein fokussiertes Popup-Fenster (980×720) neben der Website.
 * - Mobile: Öffnet eine vollflächige, daumenfreundliche Ansicht im neuen Tab / direkt.
 */
export function LiveAssistantLauncher({
  compact = false,
}: LiveAssistantLauncherProps) {
  const openLiveWindow = () => {
    const url = "/live-popup";
    const isMobile =
      window.innerWidth < 768 ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      const win = window.open(url, "_blank", "noopener");
      if (!win) {
        window.location.href = url;
      }
      return;
    }

    const w = Math.min(1020, Math.max(820, Math.round(window.screen.availWidth * 0.72)));
    const h = Math.min(760, Math.max(640, Math.round(window.screen.availHeight * 0.82)));
    const left = Math.max(0, Math.round((window.screen.availWidth - w) / 2));
    const top = Math.max(0, Math.round((window.screen.availHeight - h) / 2));

    const features = `popup=yes,width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`;
    const popup = window.open(url, "lj-live-assistent", features);

    if (popup) {
      popup.focus();
    } else {
      // Fallback falls Popup-Blocker aktiv ist
      window.location.href = url;
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={openLiveWindow}
        className="group inline-flex items-center gap-3 rounded-xl border border-[#1e4db7]/25 bg-white px-4 py-2.5 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1e4db7] hover:shadow-md"
      >
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
          <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
            <defs>
              <radialGradient id="ljOrbMini" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="55%" stopColor="#1e4db7" />
                <stop offset="100%" stopColor="#0a1a3a" />
              </radialGradient>
            </defs>
            <circle cx="24" cy="24" r="22" fill="none" stroke="#1e4db7" strokeOpacity="0.22" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="16" fill="url(#ljOrbMini)" />
            <g stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round">
              <line x1="18" y1="21" x2="18" y2="27" />
              <line x1="21" y1="17" x2="21" y2="31" />
              <line x1="24" y1="15" x2="24" y2="33" />
              <line x1="27" y1="18" x2="27" y2="30" />
              <line x1="30" y1="21" x2="30" y2="27" />
            </g>
          </svg>
        </span>
        <span>
          <span className="block font-display text-sm font-bold text-[#0f1b33]">
            Live-Assistent öffnen
          </span>
          <span className="block text-xs text-[#52627a]">
            Separates Fenster · Sprache &amp; RAG
          </span>
        </span>
        <ArrowUpRight
          className="h-4 w-4 text-[#1e4db7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openLiveWindow}
      className="group relative flex w-full max-w-2xl items-center gap-5 overflow-hidden rounded-2xl border border-[#1e4db7]/25 bg-gradient-to-r from-[#0a1a3a] via-[#102859] to-[#163a8a] p-5 text-left text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl sm:p-6"
    >
      {/* Moderne 3D-Klangkugel-Grafik direkt im Button */}
      <span className="relative flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24">
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="ljOrbBtn" cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="45%" stopColor="#2563eb" />
              <stop offset="85%" stopColor="#102859" />
              <stop offset="100%" stopColor="#07122a" />
            </radialGradient>
            <linearGradient id="ljRingBtn" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Orbitale Klangringe */}
          <ellipse
            cx="50"
            cy="50"
            rx="44"
            ry="19"
            transform="rotate(-24 50 50)"
            fill="none"
            stroke="url(#ljRingBtn)"
            strokeWidth="1.5"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="42"
            ry="17"
            transform="rotate(32 50 50)"
            fill="none"
            stroke="#93c5fd"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />

          {/* Plastische Königsblau-Sphäre */}
          <circle cx="50" cy="50" r="29" fill="url(#ljOrbBtn)" />

          {/* Harmonische Klangwellen-Balken im Zentrum */}
          <g stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round">
            <line x1="36" y1="45" x2="36" y2="55" strokeOpacity="0.8" />
            <line x1="43" y1="39" x2="43" y2="61" />
            <line x1="50" y1="33" x2="50" y2="67" />
            <line x1="57" y1="39" x2="57" y2="61" />
            <line x1="64" y1="45" x2="64" y2="55" strokeOpacity="0.8" />
          </g>
        </svg>
      </span>

      <span className="flex-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#bfdbfe]">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Gemini Live · Sprache &amp; RAG
        </span>
        <span className="mt-1 block font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
          Live-Kundensupport starten
        </span>
        <span className="mt-1 block text-sm leading-snug text-white/80">
          Öffnet sich im eigenen Fenster (Desktop &amp; Mobil) – einfach direkt
          sprechen und Antworten aus unseren Unterlagen erhalten.
        </span>
      </span>

      <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 group-hover:bg-white group-hover:text-[#102859] sm:flex">
        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
      </span>
    </button>
  );
}
