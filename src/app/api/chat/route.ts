import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { buildGroundedFallbackAnswer, retrieveRelevantDocs } from "@/lib/rag";

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      message?: string;
      history?: ChatMessageInput[];
    };

    const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
    if (!rawMessage) {
      return NextResponse.json(
        { error: "Bitte gib eine Frage ein." },
        { status: 400 }
      );
    }

    if (rawMessage.length > 1000) {
      return NextResponse.json(
        { error: "Deine Frage ist zu lang (maximal 1.000 Zeichen)." },
        { status: 400 }
      );
    }

    const { docs, sources } = retrieveRelevantDocs(rawMessage, 3);

    const contextBlock = docs
      .map(
        (doc, index) =>
          `[Dokument ${index + 1}: ${doc.title} | Kategorie: ${doc.category}]\n${doc.content}`
      )
      .join("\n\n---\n\n");

    const systemPrompt = `Du bist der offizielle KI-Kundensupport-Assistent (RAG-Demo) von LJ Digital Systems (Linus & Jasper, Taunus / Raum Frankfurt).
Antworte freundlich, präzise, verständlich (ohne Fachchinesisch) und auf Deutsch (Sie-Form).

STRIKTE REGELN (RAG-Grounding):
1. Nutze AUSSCHLIESSLICH die Informationen aus den bereitgestellten Wissensdokumenten.
2. Erfinde KEINE Preise, Fakten, Telefonnummern oder Versprechen, die nicht in den Dokumenten stehen.
3. Wenn eine Information nicht in den Dokumenten enthalten ist, sage das offen und verweise freundlich auf das kostenlose Erstgespräch mit Linus & Jasper.
4. Antworte kompakt (2–5 Sätze), klar und ohne unnötige Markdown-Formatierung.

BEREITGESTELLTE WISSENSDOKUMENTE:
${contextBlock}`;

    const recentHistory = Array.isArray(body.history)
      ? body.history
          .slice(-4)
          .filter(
            (m) =>
              (m.role === "user" || m.role === "assistant") &&
              typeof m.content === "string" &&
              m.content.trim().length > 0
          )
          .map((m) => ({
            role: m.role,
            content: m.content.slice(0, 600),
          }))
      : [];

    // 1) Primär: Vertex AI Gemini (gleiche Credentials wie Jarvis Live)
    const project = process.env.GCP_PROJECT_ID;
    const location = process.env.GCP_LOCATION || "us-central1";
    const keyFilename =
      process.env.GOOGLE_APPLICATION_CREDENTIALS ||
      path.join(process.cwd(), "config", "service_account.json");

    if (project && fs.existsSync(keyFilename)) {
      try {
        const ai = new GoogleGenAI({
          vertexai: true,
          project,
          location,
          googleAuthOptions: { keyFilename },
        });

        const historyText = recentHistory.length
          ? `Bisheriger Verlauf:\n${recentHistory
              .map((m) => `${m.role === "user" ? "Kunde" : "Assistent"}: ${m.content}`)
              .join("\n")}\n\n`
          : "";

        const result = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `${historyText}Aktuelle Kundenfrage: ${rawMessage}`,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.2,
            maxOutputTokens: 450,
          },
        });

        const answer = result.text?.trim();
        if (answer) {
          return NextResponse.json({
            answer,
            sources,
            mode: "vertex-rag",
            model: "gemini-2.5-flash",
          });
        }
      } catch (vertexErr) {
        console.error("[/api/chat] Vertex AI fallback:", vertexErr);
      }
    }

    // 2) Sekundär: OpenRouter
    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_RAG_MODEL || "google/gemini-2.5-flash";

    if (apiKey) {
      try {
        const response = await fetch(
          "https://openrouter.ai/api/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
              "HTTP-Referer": "https://lj-digital-systems.de",
              "X-Title": "LJ Digital Systems RAG Kundensupport",
            },
            body: JSON.stringify({
              model,
              temperature: 0.2,
              max_tokens: 450,
              messages: [
                { role: "system", content: systemPrompt },
                ...recentHistory,
                { role: "user", content: rawMessage },
              ],
            }),
          }
        );

        if (response.ok) {
          const data = (await response.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const answer = data.choices?.[0]?.message?.content?.trim();
          if (answer) {
            return NextResponse.json({
              answer,
              sources,
              mode: "openrouter-rag",
              model,
            });
          }
        }
      } catch {}
    }

    // 3) Lokaler Fallback
    return NextResponse.json({
      answer: buildGroundedFallbackAnswer(rawMessage, docs),
      sources,
      mode: "local-fallback",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Der KI-Assistent konnte deine Anfrage gerade nicht verarbeiten. Bitte versuche es in einem Moment erneut.",
      },
      { status: 500 }
    );
  }
}
