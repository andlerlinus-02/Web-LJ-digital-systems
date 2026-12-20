"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Website-Redesign", href: "/leistungen/website-redesign" },
  { label: "KI-Kundensupport", href: "/leistungen/ki-kundensupport" },
  { label: "E-Mail-Entlastung", href: "/leistungen/email-entlastung" },
  { label: "SEO & DSGVO", href: "/leistungen/seo-dsgvo" },
  { label: "Pakete", href: "/pakete" },
  { label: "Über uns", href: "/ueber-uns" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const solid = !isHome || scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-150 ${
        solid
          ? "border-b border-[#d8e2f0] bg-white/95 text-[#0f1b33] backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight whitespace-nowrap"
          aria-label="LJ Digital Systems Startseite"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="24"
              height="24"
              rx="4"
              stroke={solid ? "#1e4db7" : "#93c5fd"}
              strokeWidth="2"
            />
            <path
              d="M8.5 8.5V19.5H13.5M18.5 8.5V16.5C18.5 18.2 17.2 19.5 15.5 19.5"
              stroke={solid ? "#0f1b33" : "#ffffff"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-lg font-bold tracking-[-0.02em]">
            LJ Digital Systems
          </span>
        </Link>

        <nav
          className="hidden items-center gap-5 xl:gap-6 lg:flex"
          aria-label="Hauptnavigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  solid
                    ? active
                      ? "font-semibold text-[#1e4db7]"
                      : "text-[#2b3b59] hover:text-[#1e4db7]"
                    : active
                      ? "text-[#93c5fd]"
                      : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/kontakt"
            className={`rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
              solid
                ? "bg-[#1e4db7] text-white hover:bg-[#163a8a]"
                : "bg-white text-[#102859] hover:bg-[#eff5fd]"
            }`}
          >
            Kontakt
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 lg:hidden"
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#d8e2f0] bg-white px-6 py-5 text-[#0f1b33] lg:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-base font-medium text-[#0f1b33] hover:text-[#1e4db7]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/ki-assistent"
              className="text-base font-medium text-[#1e4db7]"
            >
              KI-Assistent testen
            </Link>
            <Link
              href="/kontakt"
              className="mt-1 inline-flex w-fit rounded-md bg-[#1e4db7] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163a8a]"
            >
              Erstgespräch vereinbaren
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
