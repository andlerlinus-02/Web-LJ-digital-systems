import type { Metadata } from "next";
import { SITE_INFO } from "@/data/content";
import { StickyPageHeader } from "@/components/StickyPageHeader";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO (übernommen von Alpha Inspiration GmbH).",
};

export default function DatenschutzPage() {
  const { legal } = SITE_INFO;

  return (
    <div className="pt-16">
      <StickyPageHeader title="Datenschutzerklärung" />
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="space-y-6 text-base leading-relaxed text-[#2b3b59]">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                1. Einleitung und Verantwortlicher
              </h2>
              <p className="mt-3">
                Im Folgenden informieren wir über die Verarbeitung personenbezogener
                Daten bei der Nutzung unserer Website sowie unserer Profile in
                Sozialen Medien. Personenbezogene Daten sind alle Daten, die auf
                eine konkrete natürliche Person beziehbar sind, z. B. Name oder
                IP-Adresse.
              </p>
              <p className="mt-3">
                Verantwortlicher gemäß Art. 4 Abs. 7 EU-Datenschutz-Grundverordnung
                (DSGVO) ist {legal.legalName}, {legal.address.street},{" "}
                {legal.address.zipCity}, {legal.address.country}, E-Mail:{" "}
                <a
                  href={`mailto:${legal.email}`}
                  className="text-[#1e4db7] underline underline-offset-4"
                >
                  {legal.email}
                </a>
                . Vertreten durch {legal.managingDirector}.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                2. Rechtsgrundlagen der Verarbeitung
              </h2>
              <ul className="mt-3 space-y-2">
                <li>
                  <strong>Art. 6 Abs. 1 S. 1 lit. a DSGVO:</strong> Einwilligung für
                  bestimmte Verarbeitungszwecke.
                </li>
                <li>
                  <strong>Art. 6 Abs. 1 S. 1 lit. b DSGVO:</strong> Erfüllung eines
                  Vertrages oder vorvertraglicher Maßnahmen (z. B. bei Anfragen zu
                  unseren Leistungen).
                </li>
                <li>
                  <strong>Art. 6 Abs. 1 S. 1 lit. c DSGVO:</strong> Erfüllung
                  rechtlicher Verpflichtungen (z. B. Steuer- und Handelsrecht).
                </li>
                <li>
                  <strong>Art. 6 Abs. 1 S. 1 lit. f DSGVO:</strong> Wahrung
                  berechtigter Interessen (z. B. sicherer technischer Betrieb der
                  Website).
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                3. Datenverarbeitung außerhalb des EWR und Speicherdauer
              </h2>
              <p className="mt-3">
                Soweit wir Daten an Dienstleister außerhalb des Europäischen
                Wirtschaftsraums übermitteln, erfolgt dies nur auf Basis eines
                Angemessenheitsbeschlusses der EU-Kommission (Art. 45 DSGVO, inkl.
                EU-US Data Privacy Framework) oder geeigneter Garantien wie
                EU-Standardvertragsklauseln (Art. 46 DSGVO).
              </p>
              <p className="mt-3">
                Gespeicherte Daten werden gelöscht, sobald sie für ihre
                Zweckbestimmung nicht mehr erforderlich sind und keine gesetzlichen
                Aufbewahrungspflichten entgegenstehen.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                4. Kontaktaufnahme, Server-Logfiles &amp; KI-Kundensupport-Demo
              </h2>
              <p className="mt-3">
                Bei der Kontaktaufnahme mit uns (z. B. per E-Mail, Telefon oder
                Kontaktformular) speichern wir die mitgeteilten Angaben zur
                Bearbeitung Deiner Anfrage auf Grundlage von Art. 6 Abs. 1 lit. b
                bzw. lit. f DSGVO.
              </p>
              <p className="mt-3">
                Beim rein informatorischen Aufruf unserer Website erhebt der
                Webserver technisch erforderliche Verbindungsdaten (IP-Adresse,
                Datum/Uhrzeit, abgerufene Seite, Browsertyp), um Stabilität und
                Sicherheit zu gewährleisten.
              </p>
              <p className="mt-3">
                Wenn Du unsere interaktive KI-Kundensupport-Demo (RAG-Assistent)
                nutzt, wird Deine Frage serverseitig mit unserer öffentlichen
                Beispiel-Wissensbasis abgeglichen und zur Antwortgenerierung über
                unsere API-Schnittstelle verarbeitet. Bitte gib im Demo-Chat keine
                sensiblen personenbezogenen Daten ein.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#0f1b33]">
                5. Rechte der betroffenen Personen
              </h2>
              <p className="mt-3">
                Du hast gegenüber uns jederzeit das Recht auf Auskunft, Berichtigung
                oder Löschung, Einschränkung der Verarbeitung, Widerspruch gegen die
                Verarbeitung, Datenübertragbarkeit sowie Widerruf einer erteilten
                Einwilligung. Zudem besteht ein Beschwerderecht bei einer
                Datenschutz-Aufsichtsbehörde (Übersicht unter bfdi.bund.de).
              </p>
              <p className="mt-3">
                Zur Begründung und Durchführung einer Geschäftsbeziehung nutzen wir
                keine vollautomatisierte Entscheidungsfindung gemäß Art. 22 DSGVO.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
