export type ServiceSlug =
  | "website-redesign"
  | "ki-kundensupport"
  | "email-entlastung"
  | "seo-dsgvo";

export interface ServiceDetail {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  ctaLabel: string;
  image: string;
  video: string;
  imageAlt: string;
  sectionTitle: string;
  sectionLead: string;
  highlights: { title: string; description: string }[];
  stepsTitle: string;
  steps: {
    label: string;
    detail: string;
    image: string;
    imageAlt: string;
  }[];
}

export interface PackageTier {
  id: string;
  name: string;
  subtitle: string;
  priceRange: string;
  billingNote: string;
  description: string;
  features: string[];
  featured?: boolean;
  ctaLabel: string;
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  bio: string;
  photo: string;
  photoAlt: string;
  initials: string;
}

export const SITE_INFO = {
  brand: "LJ Digital Systems",
  tagline: "Moderne Webauftritte & KI-Kundensupport für Betriebe im Taunus",
  region: "Taunus & Raum Frankfurt am Main",
  contactEmail: "lj.systems.de@gmail.com",
  legal: {
    legalName: "LJ Digital Systems – Linus [Nachname] & Jasper [Nachname] (in Gründung)",
    address: {
      street: "[Musterstraße 12 – Adresse folgt nach Gründung]",
      zipCity: "[61440 Oberursel (Taunus) – Platzhalter]",
      country: "Deutschland",
    },
    phone: "[+49 (0) 6171 / 000000 – Platzhalter]",
    phoneHref: "tel:+496171000000",
    email: "lj.systems.de@gmail.com",
    managingDirector: "Linus [Nachname] und Jasper [Nachname]",
    registerNote: "Kein Handelsregistereintrag vorhanden (Projekt in Gründung / GbR geplant).",
    vatNote:
      "Derzeit keine Umsatzsteuer-Identifikationsnummer vorhanden (Hinweis: Anwendung der Kleinunternehmerregelung gemäß § 19 UStG nach Gründung vorgesehen).",
  },
};

export const SERVICES: ServiceDetail[] = [
  {
    slug: "website-redesign",
    title: "Analyse & Website-Redesign",
    shortTitle: "Website-Redesign",
    tagline: "Ein Webauftritt, der Ihrer echten Qualität entspricht.",
    summary:
      "Wir prüfen Ihre bestehende Website auf Ladezeit, Verständlichkeit und Smartphone-Bedienung – und bauen einen ruhigen, modernen Auftritt mit klarer Kundenanfrage.",
    ctaLabel: "Website-Redesign ansehen",
    image: "/assets/section-website-redesign.png",
    video: "/assets/website-redesign-loop.mp4",
    imageAlt:
      "Architektonische Komposition klarer Naturstein- und Glasflächen für strukturiertes Website-Redesign",
    sectionTitle: "Was eine gute Betriebs-Website heute leisten muss",
    sectionLead:
      "Kunden im Taunus entscheiden in wenigen Sekunden auf dem Smartphone, ob sie anrufen oder weitersuchen. Wir sorgen für Klarheit statt Spielerei.",
    highlights: [
      {
        title: "Ehrliche Analyse zuerst",
        description:
          "Wir zeigen Ihnen konkret, wo Ihre aktuelle Seite Kunden verliert – bei Ladezeit, Struktur oder mobiler Darstellung.",
      },
      {
        title: "Perfekt auf dem Smartphone",
        description:
          "Blitzschnelle Ladezeiten, lesbare Schrift, klare Leistungen und direkter Kontakt ohne langes Suchen.",
      },
      {
        title: "Strukturierte Anfragen",
        description:
          "Interessenten geben Ort, Anliegen und Wunschtermin direkt geordnet an – kein mühsames Hinterhertelefonieren.",
      },
      {
        title: "Ruhige Gestaltung",
        description:
          "Kein überladener Baukasten-Look, sondern ein seriöses, zeitloses Erscheinungsbild für Handwerk, Praxis und Mittelstand.",
      },
    ],
    stepsTitle: "So entsteht Ihr neuer Webauftritt",
    steps: [
      {
        label: "Bestandsaufnahme vor Ort",
        detail:
          "Wir schauen uns Ihre bestehende Seite gemeinsam an und klären, welche Leistungen im Fokus stehen.",
        image: "/assets/step-redesign-1.png",
        imageAlt: "Linus im Erstgespräch vor Ort mit einem Betriebsinhaber im Taunus",
      },
      {
        label: "Klare Seitenstruktur",
        detail:
          "Wir entwerfen Aufbau, Texte und Anfrage-Strecke verständlich und ohne Fachchinesisch.",
        image: "/assets/step-redesign-2.png",
        imageAlt: "Architektonische Komposition aus weißen Porzellan- und königsblauen Glasflächen für klare Seitenstruktur",
      },
      {
        label: "Saubere Umsetzung",
        detail:
          "Wir bauen Ihre neue Seite im Hintergrund auf – schnell, barrierearm und auf jedem Gerät getestet.",
        image: "/assets/step-redesign-3.png",
        imageAlt: "Linus prüft die neue Website auf Smartphone und Tablet",
      },
      {
        label: "Nahtloser Start",
        detail:
          "Ihre Website geht ohne Ausfallzeit online. Änderungen übernehmen wir auf kurzen Zuruf.",
        image: "/assets/step-redesign-4.png?v=2",
        imageAlt: "Jasper bei der entspannten Übergabe des neuen Webauftritts",
      },
    ],
  },
  {
    slug: "ki-kundensupport",
    title: "KI-Kundensupport (RAG)",
    shortTitle: "KI-Kundensupport",
    tagline: "Antworten rund um die Uhr – streng auf Basis Ihrer Dokumente.",
    summary:
      "Viele Betriebe beantworten jeden Tag dieselben Fragen am Telefon. Unser KI-Assistent nutzt gezielt Ihre eigenen Unterlagen und erfindet keine falschen Auskünfte.",
    ctaLabel: "KI-Kundensupport ansehen",
    image: "/assets/section-ki-kundensupport.png",
    video: "/assets/ki-kundensupport-loop.mp4",
    imageAlt:
      "Skulpturale Lichtführung durch geschliffenes Glas auf dunklem Schiefer für quellentreue RAG-KI",
    sectionTitle: "Wie RAG-Technik Ihren Betrieb verlässlich entlastet",
    sectionLead:
      "Retrieval-Augmented Generation (RAG) verbindet moderne Sprachmodelle mit Ihrem eigenen Wissen – transparent, nachvollziehbar und direkt auf Ihrer Website.",
    highlights: [
      {
        title: "Ihre eigenen Dokumente als Quelle",
        description:
          "Preisrahmen, Öffnungszeiten, Wartungshinweise, Handbücher und FAQs bilden die einzige Wissensgrundlage.",
      },
      {
        title: "Keine erfundenen Antworten",
        description:
          "Steht eine Info nicht in Ihren Unterlagen, sagt der Assistent das ehrlich und leitet an Ihr Team weiter.",
      },
      {
        title: "24/7 erreichbar",
        description:
          "Interessenten erhalten auch nach Feierabend oder am Wochenende sofort eine kompetente Erstauskunft.",
      },
      {
        title: "Klar gekennzeichnet",
        description:
          "Besucher sehen transparent, dass sie mit einer KI chatten – sauber umgesetzt nach EU-AI-Act-Standards.",
      },
    ],
    stepsTitle: "In vier Schritten zu Ihrem eigenen Assistenten",
    steps: [
      {
        label: "Unterlagen auswählen",
        detail:
          "Sie bestimmen exakt, welche PDFs, FAQs oder Preislisten freigegeben werden. Vertrauliches bleibt gesperrt.",
        image: "/assets/step-ki-1.png?v=2",
        imageAlt: "Jasper wählt gemeinsam mit einem Betriebsinhaber die freigegebenen Unterlagen aus",
      },
      {
        label: "Wissensbasis aufbauen",
        detail:
          "Wir strukturieren Ihre Inhalte sauber, damit die KI jede Frage mit der passenden Quelle verknüpft.",
        image: "/assets/step-ki-2.png",
        imageAlt: "Skulpturale weiße Dokument-Ebenen vor einem königsblauen Glas-Prisma für strukturierte RAG-Wissensbasis",
      },
      {
        label: "Gemeinsam prüfen",
        detail:
          "Vor dem Start testen wir echte Kundenfragen zusammen, bis Tonfall und Genauigkeit stimmen.",
        image: "/assets/step-ki-3.png",
        imageAlt: "Linus testet den Live-Sprachassistenten direkt mit einem Betriebsinhaber",
      },
      {
        label: "Auf Ihrer Seite einbinden",
        detail:
          "Der Assistent fügt sich ruhig in Ihre Website ein und lässt sich bei neuen Preisen in Minuten aktualisieren.",
        image: "/assets/step-ki-4.png",
        imageAlt: "Königsblaue optische Glaskugel in einem silbernen Ring für ruhige Website-Integration",
      },
    ],
  },
  {
    slug: "email-entlastung",
    title: "E-Mail-Vorbereitung",
    shortTitle: "E-Mail-Entlastung",
    tagline: "Fertige Antwort-Entwürfe im Postfach – Sie behalten das letzte Wort.",
    summary:
      "Geht eine Kundenanfrage ein, bereitet das System direkt einen passenden Antwort-Entwurf auf Basis Ihrer Betriebsinfos vor. Versendet wird erst nach Ihrer Freigabe.",
    ctaLabel: "E-Mail-Entlastung ansehen",
    image: "/assets/section-email-entlastung-v2.png",
    video: "/assets/email-entlastung-loop-v2.mp4",
    imageAlt:
      "Eingehende E-Mail-Umschläge werden durch eine königsblaue Glasbrücke vorbereitet und per 1-Klick-Freigabe von Hand bestätigt",
    sectionTitle: "Schneller antworten, ohne Kontrolle abzugeben",
    sectionLead:
      "Gerade abends nach Baustelle oder Praxisalltag kostet das Beantworten von E-Mails viel Kraft. Unsere Lösung nimmt die Vorarbeit ab, bleibt aber strikt unter Ihrer Kontrolle.",
    highlights: [
      {
        title: "Passender Entwurf in Sekunden",
        description:
          "Eingehende Anfragen werden mit Ihren Leistungsbeschreibungen abgeglichen und höflich vorformuliert.",
      },
      {
        title: "Striktes 1-Klick-Prinzip",
        description:
          "Die KI verschickt niemals blind eine Nachricht. Sie prüfen kurz den Entwurf und klicken auf Senden.",
      },
      {
        title: "Ihr eigener Tonfall",
        description:
          "Keine künstlichen Standardfloskeln – die Antworten klingen so persönlich wie Ihr Betrieb.",
      },
      {
        title: "Weniger Zettelwirtschaft",
        description:
          "Alle Eckdaten einer Anfrage sind übersichtlich zusammengefasst, bevor Sie zum Hörer greifen.",
      },
    ],
    stepsTitle: "So funktioniert die 1-Klick-Freigabe im Alltag",
    steps: [
      {
        label: "Anfrage geht ein",
        detail:
          "Ein Interessent schreibt über Ihre Website oder per E-Mail zu einem konkreten Anliegen.",
        image: "/assets/step-email-1.png",
        imageAlt: "Minimalistischer weißer Briefumschlag auf dunklem königsblauem Schiefer für eingehende Kundenanfragen",
      },
      {
        label: "System prüft Ihre Infos",
        detail:
          "Das System gleicht die Anfrage mit Ihren Standardabläufen, Leistungen und Textbausteinen ab.",
        image: "/assets/step-email-2.png",
        imageAlt: "Parallele königsblaue Glasflächen richten weiße Infokarten für den automatischen Abgleich aus",
      },
      {
        label: "Entwurf liegt bereit",
        detail:
          "Ein sauber formulierter Antwort-Entwurf wartet direkt in Ihrem Postfach auf Sie.",
        image: "/assets/step-email-3.png",
        imageAlt: "Linus prüft einen fertig vorbereiteten Antwort-Entwurf am Laptop",
      },
      {
        label: "Freigeben & absenden",
        detail:
          "Sie passen bei Bedarf ein Detail an und senden mit einem Klick – schnell und 100 % sicher.",
        image: "/assets/step-email-4.png?v=2",
        imageAlt: "Jasper bestätigt einen geprüften Antwort-Entwurf per 1-Klick-Freigabe",
      },
    ],
  },
  {
    slug: "seo-dsgvo",
    title: "Lokales SEO & DSGVO-Basis",
    shortTitle: "SEO & DSGVO",
    tagline: "Im Taunus gefunden werden – technisch sauber umgesetzt.",
    summary:
      "Eine gute Website nützt nur, wenn lokale Kunden sie finden und die Technik datensparsam läuft. Wir verbinden lokale Auffindbarkeit mit sauberer technischer DSGVO-Basis.",
    ctaLabel: "SEO & DSGVO ansehen",
    image: "/assets/section-seo-dsgvo.png",
    video: "/assets/seo-dsgvo-loop.mp4",
    imageAlt:
      "Präzise ausbalancierte Schiefer- und Glasformen in ruhigem Morgenlicht für technisches Fundament und Sichtbarkeit",
    sectionTitle: "Solides technisches Fundament ohne leere Versprechen",
    sectionLead:
      "Wir setzen auf nachprüfbare Grundlagen statt teurer SEO-Tricks – und ziehen eine klare, ehrliche Grenze zwischen Technik und Rechtsberatung.",
    highlights: [
      {
        title: "Lokale Sichtbarkeit im Taunus",
        description:
          "Klare Überschriftenstruktur, schnelle Ladezeiten, saubere Metadaten und Abstimmung mit Ihrem Google-Unternehmensprofil.",
      },
      {
        title: "Datensparsame Technik",
        description:
          "Lokal eingebundene Schriftarten, SSL-Verschlüsselung und Verzicht auf unnötige Drittanbieter-Tracker.",
      },
      {
        title: "Saubere Einbindung",
        description:
          "Übersichtliche Integration von Impressum, Datenschutzerklärung und KI-Transparenzhinweis.",
      },
      {
        title: "Klare rechtliche Abgrenzung",
        description:
          "Wir leisten ausschließlich technische Umsetzung, keine Rechtsberatung. Rechtstexte kommen über seriöse Generatoren oder Ihren Anwalt.",
      },
    ],
    stepsTitle: "Unser Technik-Check in vier Schritten",
    steps: [
      {
        label: "Technik-Prüfung",
        detail:
          "Wir messen Ladezeiten, Mobilfähigkeit, SSL-Status und externe Skripte Ihrer aktuellen Seite.",
        image: "/assets/step-seo-1.png",
        imageAlt: "Königsblaue optische Glaslinse und silberner Messschieber für technischen Speed- und Website-Check",
      },
      {
        label: "Lokale Struktur schärfen",
        detail:
          "Leistungen und Einzugsgebiet im Taunus werden so strukturiert, dass Suchmaschinen sie klar einordnen.",
        image: "/assets/step-seo-2.png",
        imageAlt: "Linus am Studiofenster mit Blick in den Taunus für lokale Sichtbarkeit",
      },
      {
        label: "Datensparsam umsetzen",
        detail:
          "Schriften werden lokal gehostet, externe Einbindungen minimiert und Pflichtseiten sauber verlinkt.",
        image: "/assets/step-seo-3.png",
        imageAlt: "Königsblaue Glasschutzscheibe vor weißen Keramikblöcken für datensparsame DSGVO-Technik",
      },
      {
        label: "Übergabe & Checkliste",
        detail:
          "Sie erhalten eine verständliche Übersicht aller technischen Einstellungen für Ihre Unterlagen.",
        image: "/assets/step-seo-4.png?v=2",
        imageAlt: "Jasper übergibt die fertige Technik-Checkliste persönlich an den Betriebsinhaber",
      },
    ],
  },
];

export const PACKAGES: PackageTier[] = [
  {
    id: "basis",
    name: "Basis-Paket",
    subtitle: "Moderner Webauftritt",
    priceRange: "1.400 € – 1.900 €",
    billingNote: "einmalig · transparente Festpreis-Vereinbarung",
    description:
      "Für Betriebe, die eine moderne, schnelle Website brauchen, über die Kunden auf dem Smartphone direkt anfragen können.",
    features: [
      "Analyse Ihres bestehenden Webauftritts",
      "Modernes, mobil-optimiertes Website-Redesign",
      "Strukturierte Kundenanfrage-Strecke",
      "Lokales Basis-SEO & Ladezeit-Optimierung",
      "Technische DSGVO-Umsetzung (lokale Fonts, SSL, Pflichtseiten)",
    ],
    ctaLabel: "Basis-Paket anfragen",
  },
  {
    id: "komplett",
    name: "Komplett-Paket",
    subtitle: "Website + KI-Assistent + E-Mail-Entwürfe",
    priceRange: "2.400 € – 3.500 €",
    billingNote: "einmalig · 30–40 % Pilotkunden-Rabatt für erste Referenzen",
    description:
      "Das Gesamtpaket aus starkem Webauftritt und spürbarer Büro-Entlastung durch RAG-Kundensupport und 1-Klick-E-Mail-Vorbereitung.",
    features: [
      "Alle Leistungen aus dem Basis-Paket",
      "KI-Kundensupport (RAG) auf Ihren eigenen Dokumenten",
      "Quellentreue Antworten & EU-AI-Act-Kennzeichnung",
      "E-Mail-Antwortentwürfe mit sicherer 1-Klick-Freigabe",
      "Gemeinsamer Testlauf & persönliche Einführung vor Ort",
    ],
    featured: true,
    ctaLabel: "Komplett-Paket anfragen",
  },
  {
    id: "betreuung",
    name: "Betreuung & Wartung",
    subtitle: "Optional · Laufende Pflege",
    priceRange: "79 € – 149 €",
    billingNote: "pro Monat · externe KI-API- & Hosting-Kosten direkt beim Kunden",
    description:
      "Damit Website und Wissensdatenbank immer aktuell bleiben – mit persönlichem Ansprechpartner vor Ort ohne versteckte API-Aufschläge.",
    features: [
      "Technische Sicherheits- & System-Updates",
      "Pflege der KI-Wissensbasis (neue Preise, Öffnungszeiten)",
      "Kleine Text- und Bildanpassungen auf Zuruf",
      "Direkter Support durch Linus & Jasper im Taunus",
      "Volle Kostentransparenz bei externen Drittkosten",
    ],
    ctaLabel: "Betreuung besprechen",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Linus",
    role: "Mitgründer · Webarchitektur/Technik & Beratung",
    focus:
      "Moderne Websites (Next.js), KI-Assistenten auf eigenen Daten (RAG) & persönliche Beratung",
    bio: "Baut schnelle, übersichtliche Websites, richtet KI-Assistenten ein, die gezielt aus Ihren eigenen Unterlagen antworten (RAG), und berät Sie verständlich zu allen technischen Fragen.",
    photo: "/assets/ref-linus.png",
    photoAlt: "Studio-Porträt von Linus (LJ Digital Systems)",
    initials: "LI",
  },
  {
    name: "Jasper",
    role: "Mitgründer · Vertrieb & Finanzen",
    focus: "Kundenkontakt im Taunus, Angebote, Preiskalkulation & Rechnungen",
    bio: "Ist Ihr Ansprechpartner für Erstgespräche und Angebote. Er behält Kosten, Verträge und Rechnungen im Blick, damit von der ersten Anfrage bis zum Abschluss alles fair und nachvollziehbar bleibt.",
    photo: "/assets/jasper-landgraf-portrait.jpg",
    photoAlt: "Porträt von Jasper Landgraf (LJ Digital Systems)",
    initials: "JA",
  },
];
