export interface KnowledgeDoc {
  id: string;
  category: string;
  title: string;
  updatedAt: string;
  keywords: string[];
  content: string;
}

/**
 * Beispiel-Wissensbasis (ca. 2 Seiten Text) für die Live-RAG-Kundensupport-Demo.
 * Interessenten können dem KI-Assistenten beliebige Fragen zu Firma, Team,
 * Leistungen, Preisen, Ablauf und Datenschutz stellen.
 */
export const KNOWLEDGE_BASE: KnowledgeDoc[] = [
  {
    id: "doc-01-unternehmen",
    category: "Unternehmensprofil",
    title: "Wer ist LJ Digital Systems?",
    updatedAt: "Dezember 2026",
    keywords: [
      "firma",
      "unternehmen",
      "wer",
      "was macht",
      "lj digital",
      "taunus",
      "frankfurt",
      "region",
      "lokal",
      "mission",
      "über uns",
    ],
    content: `LJ Digital Systems ist ein lokaler Web- und KI-Service aus dem Taunus (Raum Frankfurt am Main). Wir unterstützen kleine und mittelständische Betriebe – insbesondere Handwerksbetriebe, Praxen, lokale Dienstleister, Gastronomie und Fachgeschäfte – dabei, ihren Internetauftritt auf den neuesten Stand zu bringen und zeitraubende Büro-Routinen intelligent zu entlasten.

Viele richtig gute Betriebe in unserer Region haben eine veraltete Website, die auf dem Smartphone schwer lesbar ist, und verlieren täglich Stunden durch wiederkehrende Standardfragen am Telefon oder per E-Mail. Große Werbeagenturen in Frankfurt sind oft zu teuer und zu weit weg. Genau diese Lücke schließen wir: verständlich, bezahlbar, technisch auf dem neuesten Stand und persönlich direkt vor Ort im Taunus.`,
  },
  {
    id: "doc-02-ansprechpartner",
    category: "Team & Kontakt",
    title: "Wer sind die Ansprechpartner (Linus & Jasper)?",
    updatedAt: "Dezember 2026",
    keywords: [
      "ansprechpartner",
      "team",
      "linus",
      "jasper",
      "gründer",
      "wer steckt dahinter",
      "kontakt",
      "telefon",
      "email",
      "vor ort",
      "termin",
    ],
    content: `Hinter LJ Digital Systems stehen die beiden Mitgründer Linus und Jasper aus dem Taunus. Bei uns gibt es keine anonyme Agentur-Hotline und keinen ständigen Ansprechpartner-Wechsel – Sie sprechen direkt mit den Entwicklern, die Ihr System bauen:

- Linus (Mitgründer · Technik, Webarchitektur & KI-Systeme): Verantwortlich für moderne Next.js-Webentwicklung, den Aufbau der RAG-Wissensdatenbanken, sichere API-Anbindungen und technische Performance.
- Jasper (Mitgründer · Design, Beratung & Betriebsabläufe): Verantwortlich für klares, seriöses Webdesign, persönliche Erstgespräche vor Ort, Strukturierung Ihrer Inhalte und die maßgeschneiderte E-Mail-Entwurfslogik.

Da wir direkt im Taunus zu Hause sind, kommen wir für ein Kennenlernen, für Fotos oder zur Abholung von Unterlagen gerne persönlich in Ihrem Betrieb vorbei. Kontaktieren können Sie uns jederzeit über das Beratungsformular auf der Website oder per E-Mail an lj.systems.de@gmail.com.`,
  },
  {
    id: "doc-03-website-redesign",
    category: "Leistungen",
    title: "Baustein 1: Analyse & Redesign des Webauftritts",
    updatedAt: "Dezember 2026",
    keywords: [
      "website",
      "webseite",
      "redesign",
      "relaunch",
      "analyse",
      "smartphone",
      "mobil",
      "ladezeit",
      "anfrage",
      "landingpage",
    ],
    content: `Im ersten Baustein prüfen wir Ihren bestehenden Webauftritt ehrlich und verständlich: Wie schnell lädt die Seite? Ist sie auf dem Smartphone sofort bedienbar? Finden Kunden Telefonnummer, Öffnungszeiten und Leistungen auf einen Blick?

Auf dieser Basis entwickeln wir eine moderne, übersichtliche und extrem schnelle Website bzw. interaktive Landingpage. Besonderer Fokus liegt auf einer strukturierten Kundenanfrage-Strecke: Interessenten geben direkt Leistung, Ort, Wunschtermin oder kurze Projektinfos an, sodass morgens vollständige, vorqualifizierte Anfragen in Ihrem Postfach liegen – ohne endloses Hinterhertelefonieren.`,
  },
  {
    id: "doc-04-rag-support",
    category: "Leistungen",
    title: "Baustein 2: KI-Kundensupport mit RAG-Technik",
    updatedAt: "Dezember 2026",
    keywords: [
      "ki",
      "rag",
      "chatbot",
      "assistent",
      "kundensupport",
      "support",
      "dokumente",
      "faq",
      "preislisten",
      "halluzination",
      "24/7",
    ],
    content: `Viele Betriebe beantworten jeden Tag dieselben Fragen zu Öffnungszeiten, Abläufen, Wartungshinweisen, Anfahrtsgebieten oder Preisrahmen. Wir binden einen auf Ihren Betrieb zugeschnittenen KI-Assistenten direkt auf Ihrer Website ein – rund um die Uhr erreichbar (24/7).

Das Besondere ist die RAG-Technik (Retrieval-Augmented Generation): Der Assistent rät nicht ins Blaue hinein, sondern durchsucht bei jeder Kundenfrage gezielt Ihre freigegebenen Betriebsdokumente (z. B. FAQs, Handbücher, Leistungsbeschreibungen oder Preislisten) und beantwortet die Frage streng auf dieser Quellenbasis. Steht eine Information nicht in den Dokumenten, sagt die KI das ehrlich und leitet die Anfrage sauber an Ihr Team weiter.`,
  },
  {
    id: "doc-05-email-entwuerfe",
    category: "Leistungen",
    title: "Baustein 3: E-Mail-Vorbereitung & 1-Klick-Freigabe",
    updatedAt: "Dezember 2026",
    keywords: [
      "email",
      "e-mail",
      "entwurf",
      "büro",
      "entlastung",
      "freigabe",
      "automatisierung",
      "angebot",
      "human in the loop",
    ],
    content: `Geht über Ihre Website oder per E-Mail eine neue Kundenanfrage ein, analysiert unser System die Anfrage und erstellt automatisch einen passenden, höflichen Antwort-Entwurf auf Basis Ihrer eigenen Betriebsinformationen und Textbausteine.

Unser Sicherheitsprinzip lautet dabei strikt „Human-in-the-Loop“ (1-Klick-Freigabe): Die KI verschickt niemals unkontrolliert E-Mails oder Angebote an Kunden. Sie oder ein Mitarbeiter prüfen den fertigen Entwurf kurz im Postfach, passen bei Bedarf ein Detail an und klicken auf „Senden“. Das spart pro Woche mehrere Stunden Schreibarbeit bei 100 % Kontrolle.`,
  },
  {
    id: "doc-06-seo-dsgvo",
    category: "Leistungen & Technik",
    title: "Baustein 4: Lokales SEO & technische DSGVO-Basis",
    updatedAt: "Dezember 2026",
    keywords: [
      "seo",
      "google",
      "dsgvo",
      "datenschutz",
      "ssl",
      "rechtsberatung",
      "sicherheit",
      "eu ai act",
      "kennzeichnung",
    ],
    content: `Damit Ihr Betrieb im Taunus und Raum Frankfurt online gefunden wird, achten wir von Anfang an auf sauberes lokales SEO: klare Seitenstruktur, logische Überschriften, schnelle Ladezeiten, saubere Metadaten und Unterstützung bei der Anbindung an Ihr Google-Unternehmensprofil.

Bei der DSGVO setzen wir auf eine saubere technische Basis: lokal eingebundene Schriftarten (keine unnötigen Drittanbieter-Tracker), SSL-Verschlüsselung, transparente Einbindung von Impressum und Datenschutzerklärung, klare KI-Kennzeichnung nach EU AI Act sowie kein Training öffentlicher KI-Modelle mit Ihren Betriebsdaten. Wichtige Abgrenzung: Wir leisten ausschließlich technische Umsetzung und keine Rechtsberatung – fertige Rechtstexte oder juristische Prüfungen erfolgen über anerkannte Generatoren oder Ihren Rechtsbeistand.`,
  },
  {
    id: "doc-07-preise-pakete",
    category: "Preise & Konditionen",
    title: "Pakete, Preise & Pilotkunden-Programm",
    updatedAt: "Dezember 2026",
    keywords: [
      "preis",
      "preise",
      "kosten",
      "paket",
      "pakete",
      "basis",
      "komplett",
      "wartung",
      "monatlich",
      "rabatt",
      "pilotkunde",
      "api",
    ],
    content: `Unsere Preise liegen bewusst fair unterhalb klassischer Frankfurter Agenturen (die oft 3.500 € bis 6.000 €+ verlangen), bleiben aber transparent und nachhaltig kalkuliert:

1. Basis-Paket (ca. 1.400 € – 1.900 € einmalig): Analyse der Alt-Seite, modernes Website-Redesign, Basis-SEO und technische DSGVO-Umsetzung.
2. Komplett-Paket (ca. 2.400 € – 3.500 € einmalig): Alles aus dem Basis-Paket plus maßgeschneiderter KI-Kundensupport (RAG-Assistent) und E-Mail-Entwurfshilfe mit 1-Klick-Freigabe.
3. Laufende Betreuung & Wartung (79 € – 149 € / Monat): Technische Updates, Pflege Ihrer Wissensdatenbank und persönlicher Support vor Ort.

Transparente Trennung externer Kosten: Variable Drittkosten wie KI-API-Gebühren oder eigenes Webhosting laufen direkt über den Kunden-Account – so gibt es keine versteckten Aufschläge und volle Kostentransparenz.
Pilotkunden-Angebot: Für unsere ersten Referenzbetriebe im Taunus gewähren wir einen zeitlich begrenzten Pilotkunden-Rabatt von 30–40 % im Gegenzug für ehrliches Feedback und eine Referenz.`,
  },
  {
    id: "doc-08-zielgruppen-ablauf",
    category: "Ablauf & Zielgruppe",
    title: "Für wen ist das Angebot & wie läuft ein Projekt ab?",
    updatedAt: "Dezember 2026",
    keywords: [
      "ablauf",
      "dauer",
      "schritte",
      "zielgruppe",
      "handwerk",
      "praxis",
      "gastronomie",
      "arzt",
      "wie funktioniert",
      "start",
    ],
    content: `Unser Angebot richtet sich besonders an lokale Betriebe im Taunus und Raum Frankfurt:
- Handwerksbetriebe (Heizung/Sanitär, Elektro, Tischler, Maler, Kfz-Werkstätten)
- Praxen (Physiotherapie, Zahnarzt, Tierarzt, Heilpraktiker)
- Lokale Dienstleister (Steuerbüros, Fahrschulen, Fitnessstudios, Reinigungsfirmen)
- Gastronomie und inhabergeführte Fachgeschäfte

Der Ablauf in 4 klaren Schritten (ohne Ausfallzeit für Ihren Betrieb):
1. Kostenlose Potenzialanalyse (15–20 Min., telefonisch oder vor Ort im Taunus).
2. Konzept & Datenfreigabe: Wir definieren Design, Struktur und exakt die Dokumente, die der KI-Assistent nutzen darf.
3. Umsetzung & Testlauf: Wir bauen Website und KI-Assistent im Hintergrund auf und testen alle Antworten gemeinsam.
4. Go-Live & Betreuung: Ihre neue Website geht nahtlos live – Linus & Jasper bleiben Ihre festen Ansprechpartner.`,
  },
];

export const SUGGESTED_RAG_QUESTIONS = [
  "Was macht LJ Digital Systems genau?",
  "Wer sind meine Ansprechpartner vor Ort?",
  "Was kostet eine neue Website mit KI-Assistent?",
  "Wie verhindert ihr, dass die KI falsche Antworten gibt?",
  "Verschickt die KI E-Mails einfach ohne meine Zustimmung?",
  "Gibt es ein Angebot für Pilotkunden im Taunus?",
];
