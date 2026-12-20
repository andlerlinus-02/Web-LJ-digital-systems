import Link from "next/link";
import { SITE_INFO } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-[#d8e2f0] bg-[#0a1a3a] text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-lg font-bold tracking-[-0.02em] text-white">
              {SITE_INFO.brand}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
              Lokaler Web- und KI-Service von Linus &amp; Jasper für Betriebe im
              Taunus und Raum Frankfurt. Verständlich, persönlich vor Ort und
              ohne Agentur-Overhead.
            </p>
            <p className="mt-4 text-sm text-white/60">
              {SITE_INFO.region} ·{" "}
              <a
                href={`mailto:${SITE_INFO.legal.email}`}
                className="underline underline-offset-4 hover:text-white"
              >
                {SITE_INFO.legal.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-display text-sm font-semibold text-white">
              Kernbereiche
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/leistungen/website-redesign" className="hover:text-white">
                  Analyse &amp; Website-Redesign
                </Link>
              </li>
              <li>
                <Link href="/leistungen/ki-kundensupport" className="hover:text-white">
                  KI-Kundensupport (RAG)
                </Link>
              </li>
              <li>
                <Link href="/leistungen/email-entlastung" className="hover:text-white">
                  E-Mail-Vorbereitung &amp; Freigabe
                </Link>
              </li>
              <li>
                <Link href="/leistungen/seo-dsgvo" className="hover:text-white">
                  Lokales SEO &amp; DSGVO-Basis
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-display text-sm font-semibold text-white">
              Unternehmen &amp; Rechtliches
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/ki-assistent" className="hover:text-white">
                  KI-Assistent testen
                </Link>
              </li>
              <li>
                <Link href="/wissensbasis" className="hover:text-white">
                  Beispiel-Wissensbasis
                </Link>
              </li>
              <li>
                <Link href="/pakete" className="hover:text-white">
                  Pakete &amp; Rechner
                </Link>
              </li>
              <li>
                <Link href="/ueber-uns" className="hover:text-white">
                  Über Linus &amp; Jasper
                </Link>
              </li>
              <li>
                <Link href="/impressum" className="hover:text-white">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-white">
                  Datenschutzerklärung
                </Link>
              </li>
              <li>
                <Link href="/ki-transparenz" className="hover:text-white">
                  KI-Transparenz
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_INFO.brand} · Linus &amp; Jasper · Taunus &amp; Raum Frankfurt</p>
          <p>Projekt in Gründung · Entwurfsstand mit Platzhalter-Impressum</p>
        </div>
      </div>
    </footer>
  );
}
