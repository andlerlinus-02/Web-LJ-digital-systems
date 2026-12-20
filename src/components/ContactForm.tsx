"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactForm({ initialPackage }: { initialPackage?: string }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(
    initialPackage || "komplett"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-[#1e4db7]/30 bg-[#eff5fd] p-8 text-[#0f1b33]">
        <div className="flex items-center gap-3 text-[#1e4db7]">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold">
            Vielen Dank für Ihre Anfrage, {name || "wir melden uns"}!
          </h2>
        </div>
        <p className="mt-3 text-base leading-relaxed text-[#2b3b59]">
          Ihre Anfrage wurde vorgemerkt (Demo-Modus). Linus oder Jasper melden
          sich persönlich innerhalb von 24 Stunden.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 border border-[#cbd8eb] bg-white px-4 py-2 text-sm font-semibold text-[#0f1b33] hover:border-[#1e4db7]"
        >
          Weitere Anfrage schreiben
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#0f1b33]"
          >
            Ihr Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="z. B. Thomas Weber"
            className="mt-1.5 w-full border border-[#cbd8eb] bg-white px-3.5 py-2.5 text-sm text-[#0f1b33] focus:border-[#1e4db7] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-semibold text-[#0f1b33]"
          >
            Betrieb / Unternehmen *
          </label>
          <input
            id="contact-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="z. B. Weber Heizung & Sanitär, Oberursel"
            className="mt-1.5 w-full border border-[#cbd8eb] bg-white px-3.5 py-2.5 text-sm text-[#0f1b33] focus:border-[#1e4db7] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#0f1b33]"
          >
            E-Mail-Adresse *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@ihr-betrieb.de"
            className="mt-1.5 w-full border border-[#cbd8eb] bg-white px-3.5 py-2.5 text-sm text-[#0f1b33] focus:border-[#1e4db7] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-[#0f1b33]"
          >
            Telefon (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="06171 ..."
            className="mt-1.5 w-full border border-[#cbd8eb] bg-white px-3.5 py-2.5 text-sm text-[#0f1b33] focus:border-[#1e4db7] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-package"
          className="block text-sm font-semibold text-[#0f1b33]"
        >
          Wofür interessieren Sie sich?
        </label>
        <select
          id="contact-package"
          value={selectedPackage}
          onChange={(e) => setSelectedPackage(e.target.value)}
          className="mt-1.5 w-full border border-[#cbd8eb] bg-white px-3.5 py-2.5 text-sm text-[#0f1b33] focus:border-[#1e4db7] focus:outline-none"
        >
          <option value="komplett">
            Komplett-Paket (Website + RAG-KI-Support + E-Mail-Entwürfe)
          </option>
          <option value="basis">
            Basis-Paket (Analyse, Website-Redesign, SEO &amp; DSGVO-Basis)
          </option>
          <option value="pilot">
            Pilotkunden-Programm im Taunus (30–40 % Rabatt)
          </option>
          <option value="betreuung">Laufende Betreuung &amp; Wartung</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#0f1b33]"
        >
          Kurzbeschreibung oder Link zu Ihrer aktuellen Website
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Wo drückt im Alltag aktuell am meisten der Schuh?"
          className="mt-1.5 w-full border border-[#cbd8eb] bg-white px-3.5 py-2.5 text-sm text-[#0f1b33] focus:border-[#1e4db7] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-md bg-[#1e4db7] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#102859]"
      >
        Erstgespräch anfragen
      </button>
    </form>
  );
}
