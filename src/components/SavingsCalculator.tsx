"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SavingsCalculator() {
  const [inquiries, setInquiries] = useState(25);
  const [adminHours, setAdminHours] = useState(10);

  const savedAdminHoursMonth = adminHours * 4.3 * 0.55;
  const savedInquiryHoursMonth = (inquiries * 4.3 * 8) / 60;
  const totalHoursMonth = Math.round(
    savedAdminHoursMonth + savedInquiryHoursMonth
  );
  const workDaysYear = Math.round((totalHoursMonth * 12) / 8);

  const recommendation =
    inquiries < 15 && adminHours < 7
      ? {
          title: "Passender Einstieg: Basis-Paket",
          detail:
            "Eine klare, moderne Website mit strukturierter Anfrage-Strecke bringt Ihnen sofort spürbare Entlastung.",
        }
      : {
          title: "Passender Einstieg: Komplett-Paket",
          detail:
            "Bei Ihrem Anfragevolumen sparen ein quellentreuer KI-Assistent und vorbereitete E-Mail-Entwürfe jede Woche mehrere Stunden.",
        };

  return (
    <div className="grid gap-8 border border-[#d8e2f0] bg-white p-6 lg:grid-cols-12 lg:p-10">
      <div className="lg:col-span-7">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0f1b33] sm:text-3xl">
          Zeitersparnis für Ihren Betrieb einschätzen
        </h2>
        <p className="mt-2 text-base leading-relaxed text-[#52627a]">
          Stellen Sie kurz Ihren geschätzten wöchentlichen Aufwand für
          Standardfragen und E-Mails ein:
        </p>

        <div className="mt-8 space-y-7">
          <div>
            <div className="flex items-center justify-between gap-4 text-sm font-semibold">
              <label htmlFor="calc-inquiries" className="text-[#0f1b33]">
                Wiederkehrende Kundenfragen pro Woche
              </label>
              <span className="font-display text-[#1e4db7]">
                {inquiries} Anfragen
              </span>
            </div>
            <input
              id="calc-inquiries"
              type="range"
              min={5}
              max={80}
              value={inquiries}
              onChange={(e) => setInquiries(Number(e.target.value))}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none bg-[#d8e2f0] accent-[#1e4db7]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-4 text-sm font-semibold">
              <label htmlFor="calc-admin" className="text-[#0f1b33]">
                Bürozeit für E-Mails, Rückfragen &amp; Infosuche pro Woche
              </label>
              <span className="font-display text-[#1e4db7]">
                {adminHours} Std. / Woche
              </span>
            </div>
            <input
              id="calc-admin"
              type="range"
              min={2}
              max={30}
              value={adminHours}
              onChange={(e) => setAdminHours(Number(e.target.value))}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none bg-[#d8e2f0] accent-[#1e4db7]"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between bg-[#102859] p-6 text-white lg:col-span-5 lg:p-8">
        <div>
          <p className="text-sm font-medium text-white/75">
            Geschätzter Zeitgewinn pro Monat
          </p>
          <p className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            ca. {totalHoursMonth} Std.
          </p>
          <p className="mt-2 text-sm text-white/80">
            Entspricht rund{" "}
            <strong className="text-[#bfdbfe]">
              {workDaysYear} Arbeitstagen
            </strong>{" "}
            pro Jahr.
          </p>

          <div className="mt-6 border-t border-white/15 pt-5">
            <p className="font-display text-sm font-bold text-white">
              {recommendation.title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">
              {recommendation.detail}
            </p>
          </div>
        </div>

        <Link
          href="/kontakt"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#102859] transition-colors hover:bg-[#eff5fd]"
        >
          Im Erstgespräch prüfen
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
