#!/usr/bin/env node
/**
 * Charakter- & Schritt-Bild-Generator für LJ Digital Systems (Linus & Jasper + Editorial-Grafiken)
 *
 * - Nutzt das echte Foto von Linus (`public/assets/20260728_120555.jpg`) für sein Studio-Porträt
 *   (`ref-linus.png`) sowie alle persönlichen Linus-Schritt-Szenen.
 * - Sobald ein echtes Foto von Jasper vorliegt, einfach `JASPER_SOURCE_PHOTO` auf die Datei setzen
 *   und `node scripts/generate-step-images.mjs --jasper-only --force` ausführen!
 * - Technische/automatisierte Schritte erhalten bewusst ruhige, skulpturale Königsblau-Grafiken
 *   ohne Personen für maximale visuelle Klarheit.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ENV_PATH = path.join(ROOT, ".env");
const ASSETS_DIR = path.join(ROOT, "public", "assets");

const FORCE = process.argv.includes("--force");
const LINUS_AND_GRAPHICS = process.argv.includes("--linus-and-graphics");
const JASPER_ONLY = process.argv.includes("--jasper-only");

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`.env nicht gefunden: ${filePath}`);
  for (const rawLine of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const k = line.slice(0, eq).trim();
    let v = line.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    if (!process.env[k]) process.env[k] = v;
  }
}

loadEnv(ENV_PATH);
const API_KEY = process.env.OPENROUTER_API_KEY;
if (!API_KEY) {
  console.error("Fehler: OPENROUTER_API_KEY fehlt in .env");
  process.exit(1);
}

const OPENROUTER_HEADERS = {
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
  "HTTP-Referer": "https://lj-digital-systems.de",
  "X-Title": "LJ Digital Systems Character & Graphic Generator",
};

const LINUS_REAL_PHOTO = path.join(ASSETS_DIR, "20260728_120555.jpg");
const JASPER_REF_PHOTO = path.join(ASSETS_DIR, "jasper-landgraf-portrait.jpg");

const PHOTO_STYLE =
  "Natural authentic European editorial corporate photography, crisp morning daylight, clean modern architectural background with subtle deep royal-blue (#163A8A) and pale-blue (#EFF5FD) accents, warm natural oak and honed slate materials, realistic 35mm lens depth of field, high-end German boutique studio look, zero text, zero readable letters, zero logos, zero watermarks.";

const GRAPHIC_STYLE =
  "Unified European architectural fine-art studio photography, deep regal royal blue (#0A1A3A, #163A8A, #1E4DB7), crisp sapphire sky reflections (#93C5FD), pure matte white porcelain (#F5F8FD), brushed cool silver accents, honed dark blue slate stone, crisp directional morning light, ultra-clean minimalist editorial still life, zero text, zero letters, zero logos, zero watermarks, no people, no screens, no neon.";

const LINUS_DESC =
  "the EXACT same young man from the reference photograph (keep his exact facial features, eyes, nose, jawline, and his medium-length wavy brown center-parted hair 100% identical to the reference photo), dressed cleanly in a smart dark royal-blue fine-knit crewneck sweater over a crisp white collar shirt (no logos)";

const JASPER_DESC =
  "the EXACT same young East Asian man from the reference photograph (keep his exact facial features, friendly bright smile, eyes, nose, jawline, and short dark black hair with natural parted bangs 100% identical to the reference photo), dressed cleanly in his dark navy wool blazer over a muted slate-blue knit polo sweater";

const SCENES = [
  // Linus Studio-Porträt für /ueber-uns (aus echtem Foto)
  {
    filename: "ref-linus.png",
    kind: "linus",
    prompt: `Clean natural editorial 3:2 studio portrait of ${LINUS_DESC}, warm confident natural smile, looking gently toward the camera, standing in a bright minimalist European architectural studio with soft daylight and subtle pale slate-blue background. ${PHOTO_STYLE}`,
  },

  // 1) Website-Redesign
  {
    filename: "step-redesign-1.png",
    kind: "linus",
    prompt: `Editorial 3:2 photograph featuring ${LINUS_DESC}, sitting at a warm oak table in a bright local German craftsman office, calmly showing a sleek tablet to a friendly middle-aged craftsman business owner across the table during a first website review, natural daylight through a large window. ${PHOTO_STYLE}`,
  },
  {
    filename: "step-redesign-2.png",
    kind: "graphic",
    prompt: `Minimalist 3:2 architectural studio still life: precision-cut matte white porcelain layout tiles and translucent royal-blue optical glass blocks neatly arranged in a clean golden-ratio grid on dark honed slate stone with a thin brushed silver ruler bar, symbolizing clear website architecture and page structure. ${GRAPHIC_STYLE}`,
  },
  {
    filename: "step-redesign-3.png",
    kind: "linus",
    prompt: `Editorial 3:2 photograph featuring ${LINUS_DESC}, at a clean modern oak desk holding a sleek smartphone in one hand and checking a tablet beside a laptop, testing fast mobile website responsiveness in crisp morning light with subtle royal-blue studio accents. ${PHOTO_STYLE}`,
  },
  {
    filename: "step-redesign-4.png",
    kind: "jasper",
    prompt: `Editorial 3:2 photograph featuring ${JASPER_DESC}, smiling warmly in a bright local studio during a relaxed website handover with a happy local shop owner, a modern laptop open on the oak desk between them. ${PHOTO_STYLE}`,
  },

  // 2) KI-Kundensupport (RAG)
  {
    filename: "step-ki-1.png",
    kind: "jasper",
    prompt: `Editorial 3:2 photograph featuring ${JASPER_DESC}, sitting at a tidy dark slate and oak desk with a local business owner, calmly reviewing neat white company binders and clean printed folders together. ${PHOTO_STYLE}`,
  },
  {
    filename: "step-ki-2.png",
    kind: "graphic",
    prompt: `Minimalist 3:2 architectural studio still life: neatly stacked crisp white porcelain document plates aligned in clean parallel order feeding into a precision-cut translucent royal-blue glass prism on dark honed slate, symbolizing structured RAG knowledge base indexing. ${GRAPHIC_STYLE}`,
  },
  {
    filename: "step-ki-3.png",
    kind: "linus",
    prompt: `Editorial 3:2 photograph featuring ${LINUS_DESC}, holding a sleek tablet in a bright modern local practice reception area, smiling warmly while testing a live voice assistant together with a friendly local business owner. ${PHOTO_STYLE}`,
  },
  {
    filename: "step-ki-4.png",
    kind: "graphic",
    prompt: `Minimalist 3:2 architectural studio still life: a smooth luminous royal-blue optical glass sphere resting harmoniously inside a precision brushed silver ring on a pale porcelain pedestal over dark slate in soft morning daylight, symbolizing seamless website integration of the live voice assistant. ${GRAPHIC_STYLE}`,
  },

  // 3) E-Mail-Entlastung
  {
    filename: "step-email-1.png",
    kind: "graphic",
    prompt: `Minimalist 3:2 architectural studio still life: a single crisp white folded architectural cotton-paper envelope resting cleanly on dark royal-blue honed slate, illuminated by a focused diagonal beam of crisp morning daylight, symbolizing an incoming structured customer inquiry. ${GRAPHIC_STYLE}`,
  },
  {
    filename: "step-email-2.png",
    kind: "graphic",
    prompt: `Minimalist 3:2 architectural studio still life: three translucent royal-blue optical glass panes standing vertically in parallel on dark slate, aligning soft daylight across clean white ceramic index cards, symbolizing automated matching of inquiry details with company knowledge. ${GRAPHIC_STYLE}`,
  },
  {
    filename: "step-email-3.png",
    kind: "linus",
    prompt: `Editorial 3:2 photograph featuring ${LINUS_DESC}, seated comfortably at a sunlit wooden desk looking calmly at a clean modern laptop screen reviewing a prepared message draft, relaxed approachable expression. ${PHOTO_STYLE}`,
  },
  {
    filename: "step-email-4.png",
    kind: "jasper",
    prompt: `Editorial 3:2 photograph featuring ${JASPER_DESC}, smiling calmly at a clean bright desk while lightly tapping a tablet screen with one finger to confirm a prepared reply, warm natural daylight. ${PHOTO_STYLE}`,
  },

  // 4) Lokales SEO & DSGVO-Basis
  {
    filename: "step-seo-1.png",
    kind: "graphic",
    prompt: `Minimalist 3:2 architectural studio still life: a precision-ground royal-blue optical glass lens and brushed silver architectural calipers resting over a smooth white porcelain surface on dark honed slate, symbolizing technical website speed and quality audit. ${GRAPHIC_STYLE}`,
  },
  {
    filename: "step-seo-2.png",
    kind: "linus",
    prompt: `Editorial 3:2 photograph featuring ${LINUS_DESC}, standing near a bright studio window overlooking soft green hills of the German Taunus region, holding a sleek tablet with a calm confident smile. ${PHOTO_STYLE}`,
  },
  {
    filename: "step-seo-3.png",
    kind: "graphic",
    prompt: `Minimalist 3:2 architectural studio still life: a thick sculpted translucent royal-blue optical glass shield pane protecting three pure white matte porcelain blocks resting calmly on dark honed slate in serene morning light, symbolizing clean technical privacy and data minimalism. ${GRAPHIC_STYLE}`,
  },
  {
    filename: "step-seo-4.png",
    kind: "jasper",
    prompt: `Editorial 3:2 photograph featuring ${JASPER_DESC}, handing over a crisp white minimalist handover folder to a smiling local business owner in a bright modern office, warm trustworthy atmosphere. ${PHOTO_STYLE}`,
  },
];

function extractBase64Image(data) {
  const msg = data?.choices?.[0]?.message;
  if (!msg) return null;
  if (Array.isArray(msg.images)) {
    for (const img of msg.images) {
      const url = img?.image_url?.url || img?.url;
      if (typeof url === "string" && url.startsWith("data:image/")) return url;
    }
  }
  if (Array.isArray(msg.content)) {
    for (const part of msg.content) {
      const url = part?.image_url?.url || part?.url;
      if (typeof url === "string" && url.startsWith("data:image/")) return url;
      if (part?.inline_data?.data) {
        return `data:${part.inline_data.mime_type || "image/png"};base64,${part.inline_data.data}`;
      }
    }
  }
  if (typeof msg.content === "string") {
    const m = msg.content.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/);
    if (m) return m[0];
  }
  return null;
}

function getMime(filePath) {
  return filePath.toLowerCase().endsWith(".png") ? "image/png" : "image/jpeg";
}

async function generateOne(item) {
  const outPath = path.join(ASSETS_DIR, item.filename);
  if (!FORCE && fs.existsSync(outPath) && fs.statSync(outPath).size > 20_000) {
    console.log(`[SKIP] ${item.filename}`);
    return;
  }

  const content = [];
  if (item.kind === "linus") {
    const b64 = fs.readFileSync(LINUS_REAL_PHOTO).toString("base64");
    content.push({
      type: "image_url",
      image_url: { url: `data:${getMime(LINUS_REAL_PHOTO)};base64,${b64}` },
    });
  } else if (item.kind === "jasper") {
    const b64 = fs.readFileSync(JASPER_REF_PHOTO).toString("base64");
    content.push({
      type: "image_url",
      image_url: { url: `data:${getMime(JASPER_REF_PHOTO)};base64,${b64}` },
    });
  }
  content.push({ type: "text", text: item.prompt });

  console.log(`[NANO BANANA 3 · ${item.kind.toUpperCase()}] Generiere ${item.filename}...`);
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: OPENROUTER_HEADERS,
    body: JSON.stringify({
      model: "google/gemini-nano-banana-3",
      modalities: ["image", "text"],
      image_config: { aspect_ratio: "3:2" },
      messages: [{ role: "user", content }],
    }),
  });

  if (!res.ok) {
    throw new Error(`API Fehler (${res.status}) für ${item.filename}: ${await res.text()}`);
  }
  const data = await res.json();
  const dataUrl = extractBase64Image(data);
  if (!dataUrl) throw new Error(`Kein Bild in Antwort für ${item.filename}`);

  fs.writeFileSync(outPath, Buffer.from(dataUrl.split(",")[1], "base64"));
  console.log(`[OK] Gespeichert: ${item.filename}`);
}

async function main() {
  const targets = SCENES.filter((s) => {
    if (LINUS_AND_GRAPHICS) return s.kind === "linus" || s.kind === "graphic";
    if (JASPER_ONLY) return s.kind === "jasper";
    return true;
  });

  for (let i = 0; i < targets.length; i += 4) {
    await Promise.all(targets.slice(i, i + 4).map((item) => generateOne(item)));
  }
  console.log("Fertig!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
