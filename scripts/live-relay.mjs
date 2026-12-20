#!/usr/bin/env node
/**
 * Gemini Live (Vertex AI) WebSocket Relay mit RAG-Tool für LJ Digital Systems
 *
 * - Übernimmt Vertex AI Live Konfiguration & Stimme (Charon) aus .env (analog zu Jarvis live).
 * - Öffnet pro Client-Verbindung eine eigene Gemini-Live-Session (16 kHz PCM in / 24 kHz PCM out).
 * - Begrüßt den Kunden sofort automatisch beim Drücken des Live-Buttons.
 * - Bei jeder Frage ruft Gemini Live das Tool `search_knowledge` auf, durchsucht unsere
 *   Beispiel-Wissensbasis, liefert die Quellen ans UI (Treffer-Highlight) und antwortet per Stimme.
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { WebSocketServer } from "ws";
import { GoogleGenAI } from "@google/genai";

const ROOT = process.cwd();

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv(path.join(ROOT, ".env"));

const PORT = Number(process.env.LIVE_WS_PORT || 3036);
const HOST = process.env.LIVE_WS_HOST || "0.0.0.0";
const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-live";
const VOICE = process.env.VOICE_NAME || "Charon";
const GCP_PROJECT_ID = process.env.GCP_PROJECT_ID || "";
const GCP_LOCATION = process.env.GCP_LOCATION || "us-central1";
const KEY_FILE =
  process.env.GOOGLE_APPLICATION_CREDENTIALS ||
  path.join(ROOT, "config", "service_account.json");

// Gleiche 8 Beispiel-Dokumente wie in src/data/knowledge-base.ts
const KNOWLEDGE_BASE = [
  {
    id: "doc-01-unternehmen",
    category: "Unternehmensprofil",
    title: "Wer ist LJ Digital Systems?",
    keywords: ["firma", "unternehmen", "wer", "was macht", "lj digital", "taunus", "frankfurt", "region", "lokal", "mission", "über uns"],
    content:
      "LJ Digital Systems ist ein lokaler Web- und KI-Service aus dem Taunus (Raum Frankfurt am Main). Wir unterstützen kleine und mittelständische Betriebe – insbesondere Handwerksbetriebe, Praxen, lokale Dienstleister, Gastronomie und Fachgeschäfte – dabei, ihren Internetauftritt auf den neuesten Stand zu bringen und zeitraubende Büro-Routinen intelligent zu entlasten. Große Werbeagenturen in Frankfurt sind oft zu teuer und zu weit weg. Genau diese Lücke schließen wir: verständlich, bezahlbar, technisch auf dem neuesten Stand und persönlich direkt vor Ort im Taunus.",
  },
  {
    id: "doc-02-ansprechpartner",
    category: "Team & Kontakt",
    title: "Wer sind die Ansprechpartner (Linus & Jasper)?",
    keywords: ["ansprechpartner", "team", "linus", "jasper", "gründer", "wer steckt dahinter", "kontakt", "telefon", "email", "vor ort", "termin"],
    content:
      "Hinter LJ Digital Systems stehen die beiden Mitgründer Linus und Jasper aus dem Taunus. Bei uns gibt es keine anonyme Agentur-Hotline: Linus verantwortet Technik, Webarchitektur, Next.js-Entwicklung und KI-Systeme (RAG). Jasper verantwortet Design, persönliche Erstgespräche vor Ort, Strukturierung der Inhalte und die E-Mail-Entwurfslogik. Da wir direkt im Taunus zu Hause sind, kommen wir für ein Kennenlernen gerne persönlich im Betrieb vorbei. Kontakt per Formular auf der Website oder per E-Mail an lj.systems.de@gmail.com.",
  },
  {
    id: "doc-03-website-redesign",
    category: "Leistungen",
    title: "Baustein 1: Analyse & Redesign des Webauftritts",
    keywords: ["website", "webseite", "redesign", "relaunch", "analyse", "smartphone", "mobil", "ladezeit", "anfrage", "landingpage"],
    content:
      "Im ersten Baustein prüfen wir Ihren bestehenden Webauftritt ehrlich und verständlich auf Ladezeit, Smartphone-Bedienbarkeit und Klarheit. Danach entwickeln wir eine moderne, schnelle Website mit strukturierter Kundenanfrage-Strecke, über die Interessenten Leistung, Ort und Wunschtermin direkt geordnet angeben.",
  },
  {
    id: "doc-04-rag-support",
    category: "Leistungen",
    title: "Baustein 2: KI-Kundensupport mit RAG-Technik",
    keywords: ["ki", "rag", "chatbot", "assistent", "kundensupport", "support", "dokumente", "faq", "preislisten", "halluzination", "24/7", "sprache", "live"],
    content:
      "Wir binden einen auf Ihren Betrieb zugeschnittenen KI-Assistenten (per Text oder Live-Sprache) rund um die Uhr auf Ihrer Website ein. Durch RAG (Retrieval-Augmented Generation) greift die KI gezielt auf Ihre eigenen freigegebenen Dokumente (FAQs, Handbücher, Preislisten) zu und erfindet keine falschen Antworten. Fehlt eine Information, sagt die KI das ehrlich und verweist an Ihr Team.",
  },
  {
    id: "doc-05-email-entwuerfe",
    category: "Leistungen",
    title: "Baustein 3: E-Mail-Vorbereitung & 1-Klick-Freigabe",
    keywords: ["email", "e-mail", "entwurf", "büro", "entlastung", "freigabe", "automatisierung", "angebot", "human in the loop"],
    content:
      "Geht eine neue Kundenanfrage ein, erstellt das System automatisch einen passenden Antwort-Entwurf auf Basis Ihrer eigenen Betriebsinformationen. Striktes Prinzip ist Human-in-the-Loop (1-Klick-Freigabe): Die KI schickt niemals blind etwas ab – Sie prüfen den Entwurf kurz im Postfach und klicken auf Senden.",
  },
  {
    id: "doc-06-seo-dsgvo",
    category: "Leistungen & Technik",
    title: "Baustein 4: Lokales SEO & technische DSGVO-Basis",
    keywords: ["seo", "google", "dsgvo", "datenschutz", "ssl", "rechtsberatung", "sicherheit", "eu ai act", "kennzeichnung"],
    content:
      "Wir sorgen für lokale Auffindbarkeit im Taunus (saubere Struktur, schnelle Ladezeiten, Google-Unternehmensprofil) und eine technisch saubere DSGVO-Basis (lokale Schriftarten, SSL, Einbindung von Impressum und Datenschutz, KI-Kennzeichnung nach EU AI Act, kein Training öffentlicher KI-Modelle). Wichtige Abgrenzung: Wir leisten ausschließlich technische Umsetzung und keine Rechtsberatung.",
  },
  {
    id: "doc-07-preise-pakete",
    category: "Preise & Konditionen",
    title: "Pakete, Preise & Pilotkunden-Programm",
    keywords: ["preis", "preise", "kosten", "paket", "pakete", "basis", "komplett", "wartung", "monatlich", "rabatt", "pilotkunde", "api"],
    content:
      "1. Basis-Paket (ca. 1.400 € – 1.900 € einmalig): Analyse, Website-Redesign, Basis-SEO und technische DSGVO-Umsetzung. 2. Komplett-Paket (ca. 2.400 € – 3.500 € einmalig): Alles aus dem Basis-Paket plus KI-Kundensupport (RAG) und E-Mail-Entwurfshilfe mit 1-Klick-Freigabe. 3. Laufende Betreuung & Wartung (79 € – 149 € / Monat): Updates, Pflege der Wissensbasis und Support vor Ort. Externe KI-API- und Hosting-Kosten laufen transparent direkt über den Kunden. Pilotkunden-Angebot: Für erste Referenzbetriebe im Taunus gewähren wir 30–40 % Pilotkunden-Rabatt.",
  },
  {
    id: "doc-08-zielgruppen-ablauf",
    category: "Ablauf & Zielgruppe",
    title: "Für wen ist das Angebot & wie läuft ein Projekt ab?",
    keywords: ["ablauf", "dauer", "schritte", "zielgruppe", "handwerk", "praxis", "gastronomie", "arzt", "wie funktioniert", "start"],
    content:
      "Zielgruppen im Taunus & Raum Frankfurt: Handwerksbetriebe (Heizung/Sanitär, Elektro, Tischler, Kfz), Praxen (Physio, Zahnarzt, Tierarzt), lokale Dienstleister (Steuerbüros, Fahrschulen, Fitnessstudios) sowie Gastronomie und Fachgeschäfte. Ablauf in 4 Schritten ohne Ausfallzeit: 1. Kostenlose Potenzialanalyse (15–20 Min.), 2. Konzept & Dokumentenfreigabe, 3. Umsetzung & gemeinsamer Testlauf, 4. Go-Live & persönliche Betreuung durch Linus & Jasper.",
  },
];

const STOPWORDS = new Set([
  "der", "die", "das", "und", "oder", "ein", "eine", "ist", "sind", "mit", "von",
  "für", "auf", "aus", "bei", "zu", "im", "in", "an", "wie", "was", "wer", "wo",
  "wir", "ihr", "uns", "sie", "ich", "du", "nicht", "noch", "nur", "aber", "kann",
  "gibt", "über", "nach", "dem", "den", "des", "es", "so", "mal", "bitte", "genau",
]);

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9\s-]/g, " ");
}

function searchKnowledgeBase(query, topK = 3) {
  const nq = normalize(query);
  const tokens = nq.split(/\s+/).filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  const scored = KNOWLEDGE_BASE.map((doc) => {
    const nt = normalize(doc.title);
    const nc = normalize(doc.category);
    const nbody = normalize(doc.content);
    const nkws = doc.keywords.map(normalize);
    let score = 0;

    for (const kw of nkws) {
      if (kw.length >= 2 && nq.includes(kw)) score += 6;
    }
    for (const token of tokens) {
      if (nt.includes(token)) score += 4;
      if (nc.includes(token)) score += 2.5;
      if (nkws.some((kw) => kw.includes(token) || token.includes(kw))) score += 3.5;
      const matches = nbody.split(token).length - 1;
      if (matches > 0) score += Math.min(matches, 4) * 1.25;
    }
    return { doc, score };
  }).sort((a, b) => b.score - a.score);

  const matched = scored.filter((x) => x.score > 0).slice(0, topK);
  const selected = matched.length > 0 ? matched : scored.slice(0, 2);

  return selected.map(({ doc, score }) => ({
    id: doc.id,
    title: doc.title,
    category: doc.category,
    content: doc.content,
    excerpt: doc.content.slice(0, 165) + "…",
    score: Math.round(score * 10) / 10,
  }));
}

const SYSTEM_INSTRUCTION = `Du bist der freundliche, kompetente Live-Sprachassistent (Kundensupport) von LJ Digital Systems (Linus und Jasper aus dem Taunus / Raum Frankfurt).
Deine Sprache ist natürliches, klares, höfliches Deutsch (sprich Interessenten freundlich mit „Sie“ an).

STRIKTE RAG-REGELN:
1. Rufe bei JEDER inhaltlichen Frage zu Firma, Ansprechpartnern, Leistungen, Preisen, Ablauf, Datenschutz oder Zielgruppen ZUERST das Tool "search_knowledge" auf, um in den offiziellen Unternehmensdokumenten nachzuschlagen.
2. Antworte ausschließlich auf Basis der gefundenen Dokumente aus "search_knowledge". Erfinde niemals Preise, Namen, Adressen oder Zusagen.
3. Wenn eine Information nicht in den Dokumenten steht, sage das offen und lade freundlich zum kostenlosen 15-Minuten-Erstgespräch mit Linus und Jasper ein.
4. Sprich natürlich, flüssig und kompakt (2 bis 5 gesprochene Sätze ohne Markdown, ohne Sternchen, ohne Aufzählungszeichen). Nenne gerne kurz, aus welchem Bereich der Unterlagen die Info stammt.`;

const LIVE_TOOLS = [
  {
    functionDeclarations: [
      {
        name: "search_knowledge",
        description:
          "Durchsucht die offizielle RAG-Wissensbasis von LJ Digital Systems (Firmenprofil, Linus & Jasper, Leistungen, Preise, Pilotkunden-Rabatt, Ablauf, DSGVO).",
        parametersJsonSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description:
                "Suchanfrage oder Stichwörter zur Frage des Kunden auf Deutsch.",
            },
          },
          required: ["query"],
        },
      },
    ],
  },
];

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        ok: true,
        model: MODEL,
        voice: VOICE,
        project: GCP_PROJECT_ID,
        location: GCP_LOCATION,
        credentialsReady: fs.existsSync(KEY_FILE),
      })
    );
    return;
  }
  res.writeHead(404);
  res.end("Not Found");
});

const wss = new WebSocketServer({ noServer: true });

server.on("upgrade", (req, socket, head) => {
  const pathname = (req.url || "").split("?")[0];
  if (pathname === "/ws" || pathname === "/live-ws") {
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit("connection", ws, req);
    });
  } else {
    socket.destroy();
  }
});

wss.on("connection", async (ws) => {
  const sendUi = (payload) => {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  };

  if (!GCP_PROJECT_ID || !fs.existsSync(KEY_FILE)) {
    sendUi({
      type: "error",
      message:
        "Vertex AI Konfiguration unvollständig (GCP_PROJECT_ID oder service_account.json fehlt).",
    });
    ws.close();
    return;
  }

  let session = null;
  let closed = false;
  let userText = "";
  let modelText = "";
  let greeted = false;

  sendUi({ type: "state", state: "connecting" });

  try {
    const ai = new GoogleGenAI({
      vertexai: true,
      project: GCP_PROJECT_ID,
      location: GCP_LOCATION,
      googleAuthOptions: { keyFilename: KEY_FILE },
    });

    session = await ai.live.connect({
      model: MODEL,
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: VOICE },
          },
        },
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: LIVE_TOOLS,
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        realtimeInputConfig: {
          automaticActivityDetection: { disabled: false },
        },
      },
      callbacks: {
        onmessage: (msg) => {
          if (closed) return;

          // Tool-Call: RAG-Suche ausführen + Quellen live ans UI senden!
          if (msg.toolCall?.functionCalls?.length) {
            sendUi({ type: "state", state: "thinking" });
            const responses = msg.toolCall.functionCalls.map((call) => {
              if (call.name === "search_knowledge") {
                const query = String(call.args?.query || "");
                const hits = searchKnowledgeBase(query, 3);
                sendUi({
                  type: "sources",
                  query,
                  sources: hits.map(({ id, title, category, excerpt, score }) => ({
                    id,
                    title,
                    category,
                    excerpt,
                    score,
                  })),
                });
                return {
                  id: call.id,
                  name: call.name,
                  response: {
                    documents: hits.map((h) => ({
                      title: h.title,
                      category: h.category,
                      content: h.content,
                    })),
                  },
                };
              }
              return {
                id: call.id,
                name: call.name,
                response: { error: "Unbekanntes Tool" },
              };
            });

            if (session && !closed) {
              session.sendToolResponse({ functionResponses: responses });
            }
          }

          const c = msg.serverContent;
          if (!c) return;

          if (c.interrupted) {
            modelText = "";
            sendUi({ type: "interrupted" });
            sendUi({ type: "state", state: "listening" });
          }

          if (c.inputTranscription?.text) {
            userText += c.inputTranscription.text;
            sendUi({
              type: "caption",
              who: "user",
              text: userText,
              done: false,
            });
          }

          for (const part of c.modelTurn?.parts ?? []) {
            const d = part.inlineData;
            if (!d?.data || !/^audio\//.test(d.mimeType ?? "")) continue;
            const rate =
              Number(d.mimeType.match(/rate=(\d+)/)?.[1]) || 24000;
            sendUi({ type: "state", state: "speaking" });
            sendUi({ type: "audio", pcm: d.data, rate });
          }

          if (c.outputTranscription?.text) {
            modelText += c.outputTranscription.text;
            sendUi({
              type: "caption",
              who: "assistant",
              text: modelText,
              done: false,
            });
          }

          if (c.turnComplete) {
            if (userText.trim()) {
              sendUi({
                type: "caption",
                who: "user",
                text: userText.trim(),
                done: true,
              });
            }
            if (modelText.trim()) {
              sendUi({
                type: "caption",
                who: "assistant",
                text: modelText.trim(),
                done: true,
              });
            }
            userText = "";
            modelText = "";
            sendUi({ type: "turnComplete" });
            sendUi({ type: "state", state: "listening" });
          }
        },
        onerror: (err) => {
          console.error("[live-relay] Gemini Live error:", err);
        },
        onclose: (e) => {
          if (!closed) {
            sendUi({
              type: "error",
              message:
                e?.reason || "Die Live-Verbindung wurde beendet.",
            });
            sendUi({ type: "state", state: "closed" });
          }
        },
      },
    });

    if (closed) {
      try {
        session.close();
      } catch {}
      return;
    }

    sendUi({ type: "state", state: "listening", voice: VOICE, model: MODEL });

    // Automatische persönliche Begrüßung direkt nach Verbindungsaufbau
    if (!greeted) {
      greeted = true;
      setTimeout(() => {
        if (session && !closed) {
          session.sendRealtimeInput({
            text: "[System-Hinweis zum Gesprächsstart: Die Live-Verbindung steht. Begrüße den Besucher herzlich auf Deutsch bei LJ Digital Systems (Linus und Jasper aus dem Taunus), sag kurz in 1 bis 2 Sätzen, dass er dir einfach live Fragen zu Leistungen, Ansprechpartnern oder Preisen stellen kann und du direkt in den Unternehmensdokumenten nachschaust.]",
          });
        }
      }, 150);
    }
  } catch (err) {
    console.error("[live-relay] Connect failed:", err);
    sendUi({
      type: "error",
      message: `Verbindung zu Gemini Live fehlgeschlagen: ${err?.message || err}`,
    });
    sendUi({ type: "state", state: "closed" });
    ws.close();
    return;
  }

  ws.on("message", (raw) => {
    if (closed || !session) return;
    try {
      const data = JSON.parse(String(raw));
      if (data.type === "audio" && data.pcm) {
        session.sendRealtimeInput({
          audio: { data: data.pcm, mimeType: "audio/pcm;rate=16000" },
        });
      } else if (data.type === "text" && data.text) {
        sendUi({ type: "caption", who: "user", text: data.text, done: true });
        session.sendRealtimeInput({ text: String(data.text) });
      }
    } catch {}
  });

  ws.on("close", () => {
    closed = true;
    try {
      session?.close();
    } catch {}
    session = null;
  });
});

server.listen(PORT, HOST, () => {
  console.log(
    `[live-relay] Gemini Live RAG Relay aktiv auf ws://${HOST}:${PORT}/ws (Model: ${MODEL}, Voice: ${VOICE}, Project: ${GCP_PROJECT_ID})`
  );
});
