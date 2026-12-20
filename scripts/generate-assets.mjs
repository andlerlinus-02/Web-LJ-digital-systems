#!/usr/bin/env node
/**
 * Asset-Generierungs-Skript für LJ Digital Systems (Königsblau Editorial-Edition)
 *
 * - Liest OPENROUTER_API_KEY ausschließlich aus der lokalen .env.
 * - Generiert 5 einheitliche Editorial-Visuals (Hero + 4 Kernbereiche) über
 *   OpenRouter (google/gemini-nano-banana-3) -> public/assets/*.png
 * - Generiert 5 ruhige 5s 16:9 Loop-Animationen über OpenRouter (alibaba/happywan)
 *   -> public/assets/*-loop.mp4 (Standard: 480p Vorschau, mit --1080p für Produktion)
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ENV_PATH = path.join(ROOT, ".env");
const ASSETS_DIR = path.join(ROOT, "public", "assets");

const FORCE = process.argv.includes("--force");
const IMAGES_ONLY = process.argv.includes("--images-only");
const VIDEOS_ONLY = process.argv.includes("--videos-only");
const KI_PRISM = process.argv.includes("--ki-prism");
const EMAIL_V2 = process.argv.includes("--email-v2");
const RESOLUTION = process.argv.includes("--1080p") ? "1080p" : "480p";

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`.env nicht gefunden unter ${filePath}`);
  }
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
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnv(ENV_PATH);

const API_KEY = process.env.OPENROUTER_API_KEY;
if (!API_KEY) {
  console.error("Fehler: OPENROUTER_API_KEY ist in .env nicht gesetzt.");
  process.exit(1);
}

fs.mkdirSync(ASSETS_DIR, { recursive: true });

const OPENROUTER_HEADERS = {
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
  "HTTP-Referer": "https://lj-digital-systems.de",
  "X-Title": "LJ Digital Systems Royal Blue Asset Generator",
};

const STYLE_GUARD =
  "Unified European architectural fine-art studio photography, deep regal royal blue (#0A1A3A, #163A8A, #1E4DB7), crisp sapphire sky light reflections (#93C5FD), pure matte porcelain white (#F5F8FD), brushed cool silver accents, tactile architectural glass and honed dark blue slate stone, crisp natural morning light, ultra-clean minimalist corporate editorial aesthetic, zero text, zero letters, zero logos, zero watermarks, no people, no screens, no neon.";

const ASSETS = [
  {
    imageFile: "hero-key-visual.png",
    videoFile: "hero-loop.mp4",
    aspectRatio: "16:9",
    imagePrompt: `Wide cinematic 16:9 architectural fine-art composition: serene deep royal-blue mirror-still water over dark blue slate at peaceful dawn, with graceful sculpted translucent royal-blue and frosted crystal glass architectural ribbons floating gently on the right side catching soft sapphire morning sunbeams, generous clean deep royal-blue negative space on the left half for crisp white headline legibility. ${STYLE_GUARD}`,
    videoPrompt:
      "Completely locked static camera, ultra-smooth silky slow-motion: graceful sculpted royal-blue frosted glass ribbons gently undulate and breathe in slow motion above calm royal-blue water while luminous sapphire sunbeams glide across the curved glass surfaces and subtle ripples shimmer on the water, zero jitter, zero cuts, no flashes.",
  },
  {
    imageFile: "section-website-redesign.png",
    videoFile: "website-redesign-loop.mp4",
    aspectRatio: "16:9",
    imagePrompt: `Minimalist architectural studio still life: precision-cut slabs of matte white porcelain, translucent royal-blue optical glass, and a thin brushed silver architectural beam balanced harmoniously in golden-ratio geometry over deep royal-blue honed stone, soft directional morning light casting crisp architectural shadows, symbolizing modern web architecture and visual clarity. ${STYLE_GUARD}`,
    videoPrompt:
      "Completely locked static camera, ultra-smooth silky slow-motion: translucent royal-blue glass slabs and the brushed silver bar glide smoothly and subtly into crisp architectural alignment while a bright beam of morning sunlight sweeps gracefully across the white porcelain and casts moving geometric shadows, zero jitter, zero cuts, no flashes.",
  },
  {
    imageFile: "section-ki-kundensupport.png",
    videoFile: "ki-kundensupport-loop.mp4",
    aspectRatio: "16:9",
    imagePrompt: `Minimalist fine-art studio still life: a precision-cut deep royal-blue optical crystal prism resting on dark honed stone, cleanly focusing three soft parallel beams of pure daylight into one crisp luminous sapphire-white beam illuminating a smooth porcelain block, symbolizing retrieval-augmented clarity, grounded documents, and trustworthy AI customer support. ${STYLE_GUARD}`,
    videoPrompt:
      "Completely locked static camera, ultra-smooth silky slow-motion: three glowing streams of pure daylight flow visibly into the royal-blue crystal prism, refracting with luminous sapphire caustic light pulses into a bright steady beam that illuminates the white porcelain block with gentle shimmering energy, zero jitter, zero cuts, no flashes.",
  },
  {
    imageFile: "section-email-entlastung.png",
    videoFile: "email-entlastung-loop.mp4",
    aspectRatio: "16:9",
    imagePrompt: `Minimalist editorial still life: finely layered architectural sheets of crisp white cotton paper and translucent pale-blue frosted vellum arranged in calm order on deep royal-blue slate stone, anchored by a small sculpted brushed silver cylinder catching clean morning sunlight, symbolizing prepared email drafts and effortless human approval. ${STYLE_GUARD}`,
    videoPrompt:
      "Completely locked static camera, ultra-smooth silky slow-motion: translucent pale-blue vellum and crisp white architectural sheets rise and settle gracefully in a gentle breeze like turning pages, while clean morning sunlight glides across the brushed silver cylinder on deep royal-blue stone, zero jitter, zero cuts, no flashes.",
  },
  {
    imageFile: "section-seo-dsgvo.png",
    videoFile: "seo-dsgvo-loop.mp4",
    aspectRatio: "16:9",
    imagePrompt: `Minimalist architectural still life: smooth matte white ceramic spheres and deep royal-blue optical glass rings nested in crystal-clear shallow water inside a dark blue slate basin with gentle concentric water ripples and a soft sapphire light reflection at the center, symbolizing local visibility, trust, privacy, and a solid technical foundation. ${STYLE_GUARD}`,
    videoPrompt:
      "Completely locked static camera, ultra-smooth silky slow-motion: clear luminous concentric water ripples continuously expand outward from the center across the crystal-clear shallow basin around the royal-blue glass rings and white ceramic spheres, with shimmering sapphire light reflections dancing gently on the water surface, zero jitter, zero cuts.",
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
        const mime = part.inline_data.mime_type || "image/png";
        return `data:${mime};base64,${part.inline_data.data}`;
      }
    }
  }
  if (typeof msg.content === "string") {
    const match = msg.content.match(
      /data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/
    );
    if (match) return match[0];
  }
  return null;
}

async function generateImage(asset) {
  const outPath = path.join(ASSETS_DIR, asset.imageFile);
  if (!FORCE && fs.existsSync(outPath)) {
    console.log(`[SKIP] ${asset.imageFile} existiert bereits.`);
    return outPath;
  }

  console.log(`[NANO BANANA 3] Generiere ${asset.imageFile}...`);
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: OPENROUTER_HEADERS,
    body: JSON.stringify({
      model: "google/gemini-nano-banana-3",
      modalities: ["image", "text"],
      image_config: { aspect_ratio: asset.aspectRatio },
      messages: [
        { role: "user", content: [{ type: "text", text: asset.imagePrompt }] },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Image API Fehler (${res.status}): ${await res.text()}`);
  }

  const data = await res.json();
  const dataUrl = extractBase64Image(data);
  if (!dataUrl) {
    throw new Error(`Kein Bild in Antwort für ${asset.imageFile} gefunden.`);
  }

  const base64 = dataUrl.split(",")[1];
  fs.writeFileSync(outPath, Buffer.from(base64, "base64"));
  console.log(`[OK] Gespeichert: ${outPath}`);
  return outPath;
}

async function generateVideo(asset) {
  const imgPath = path.join(ASSETS_DIR, asset.imageFile);
  const outPath = path.join(ASSETS_DIR, asset.videoFile);

  if (!fs.existsSync(imgPath)) {
    throw new Error(`Basisbild fehlt für Video: ${imgPath}`);
  }
  if (!FORCE && fs.existsSync(outPath) && fs.statSync(outPath).size > 50_000) {
    console.log(`[SKIP] ${asset.videoFile} existiert bereits.`);
    return;
  }

  const imgBase64 = fs.readFileSync(imgPath).toString("base64");
  const frameUrl = `data:image/png;base64,${imgBase64}`;

  console.log(`[HAPPYWAN ${RESOLUTION}] Starte ${asset.videoFile}...`);
  const res = await fetch("https://openrouter.ai/api/v1/videos", {
    method: "POST",
    headers: OPENROUTER_HEADERS,
    body: JSON.stringify({
      model: "alibaba/happywan",
      prompt: asset.videoPrompt,
      frame_images: [
        {
          type: "image_url",
          frame_type: "first_frame",
          image_url: { url: frameUrl },
        },
      ],
      duration: 5,
      aspect_ratio: "16:9",
      resolution: RESOLUTION,
    }),
  });

  if (!res.ok) {
    throw new Error(`Video API Fehler (${res.status}): ${await res.text()}`);
  }

  const job = await res.json();
  const pollUrl =
    job.polling_url || `https://openrouter.ai/api/v1/videos/${job.id}`;

  for (let attempt = 0; attempt < 60; attempt++) {
    await new Promise((r) => setTimeout(r, 10000));
    const pollRes = await fetch(pollUrl, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
    const statusData = await pollRes.json();
    const status = String(statusData.status || statusData.state || "").toLowerCase();
    console.log(`  [${asset.videoFile}] Status: ${status}`);

    if (status === "completed" || status === "succeeded") {
      const videoUrl =
        statusData.unsigned_urls?.[0] ||
        statusData.urls?.[0] ||
        statusData.video_url ||
        statusData.output?.[0]?.url ||
        statusData.output?.url;
      if (!videoUrl) {
        throw new Error(
          `Keine Video-URL in Antwort: ${JSON.stringify(statusData)}`
        );
      }
      const dlHeaders = videoUrl.includes("openrouter.ai")
        ? { Authorization: `Bearer ${API_KEY}` }
        : {};
      let vidRes = await fetch(videoUrl, { headers: dlHeaders });
      if (!vidRes.ok && vidRes.status === 401) {
        vidRes = await fetch(videoUrl, {
          headers: { Authorization: `Bearer ${API_KEY}` },
        });
      }
      if (!vidRes.ok) {
        throw new Error(
          `Video-Download fehlgeschlagen (${vidRes.status}): ${await vidRes.text()}`
        );
      }
      const buf = Buffer.from(await vidRes.arrayBuffer());
      if (buf.length < 50_000) {
        throw new Error(
          `Heruntergeladene Datei zu klein (${buf.length} Bytes): ${buf.toString("utf8").slice(0, 200)}`
        );
      }
      fs.writeFileSync(outPath, buf);
      console.log(
        `[OK] Video gespeichert: ${outPath} (${(buf.length / 1024 / 1024).toFixed(2)} MB)`
      );
      return;
    }
    if (status === "failed" || status === "error") {
      throw new Error(`Video-Job fehlgeschlagen: ${JSON.stringify(statusData)}`);
    }
  }
  throw new Error(`Timeout bei ${asset.videoFile}`);
}

async function generateKiPrismTransition() {
  const endImgPath = path.join(ASSETS_DIR, "section-ki-kundensupport.png");
  const startImgPath = path.join(
    ASSETS_DIR,
    "section-ki-kundensupport-start.png"
  );
  const outVideoPath = path.join(ASSETS_DIR, "ki-kundensupport-loop.mp4");

  if (!fs.existsSync(endImgPath)) {
    throw new Error(`Zielbild fehlt: ${endImgPath}`);
  }

  const endBase64 = fs.readFileSync(endImgPath).toString("base64");
  const endDataUrl = `data:image/png;base64,${endBase64}`;

  // 1) Start-Frame per Image-to-Image erzeugen (identische Szene OHNE Lichtstrahlen)
  if (FORCE || !fs.existsSync(startImgPath)) {
    console.log(
      "[NANO BANANA 3] Erzeuge Start-Frame section-ki-kundensupport-start.png (unbeleuchtet vor Lichteinfall)..."
    );
    const editRes = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: OPENROUTER_HEADERS,
        body: JSON.stringify({
          model: "google/gemini-nano-banana-3",
          modalities: ["image", "text"],
          image_config: { aspect_ratio: "16:9" },
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "image_url",
                  image_url: { url: endDataUrl },
                },
                {
                  type: "text",
                  text: "Edit this exact photograph while keeping the EXACT same camera angle, composition, dark honed slate table, royal-blue glass prism position, white matte porcelain cube position, two small ceramic tiles, brushed silver bar, wall, window, and soft ambient daylight: completely REMOVE the three white light beams coming from the left, completely REMOVE the refracted light beams inside the prism, completely REMOVE the bright exit beam between the prism and the cube, and completely REMOVE the glowing bright light spot on the front face of the white porcelain cube, leaving the royal-blue prism and the matte white cube completely unlit, calm, and clean before any light beams enter. Zero text, zero logos, zero watermarks.",
                },
              ],
            },
          ],
        }),
      }
    );

    if (!editRes.ok) {
      throw new Error(
        `Start-Frame API Fehler (${editRes.status}): ${await editRes.text()}`
      );
    }

    const editData = await editRes.json();
    const startUrl = extractBase64Image(editData);
    if (!startUrl) {
      throw new Error("Kein Start-Frame-Bild in der Antwort gefunden.");
    }
    fs.writeFileSync(
      startImgPath,
      Buffer.from(startUrl.split(",")[1], "base64")
    );
    console.log(`[OK] Start-Frame gespeichert: ${startImgPath}`);
  }

  // 2) HappyWan Start -> End Animation: Strahlen von links -> Prisma -> Würfel
  const startBase64 = fs.readFileSync(startImgPath).toString("base64");
  const startDataUrl = `data:image/png;base64,${startBase64}`;

  console.log(
    `[HAPPYWAN ${RESOLUTION}] Starte Start->End Prisma-Strahlen-Animation (ki-kundensupport-loop.mp4)...`
  );
  const vidCreateRes = await fetch("https://openrouter.ai/api/v1/videos", {
    method: "POST",
    headers: OPENROUTER_HEADERS,
    body: JSON.stringify({
      model: "alibaba/happywan",
      prompt:
        "Completely locked static camera, zero camera movement, ultra-smooth silky optical light propagation: starting from the calm unlit royal-blue glass prism and unlit matte white porcelain cube, three distinct luminous white light beams smoothly enter from the far left edge of the frame, travel continuously rightward into the royal-blue crystal prism, refract and converge inside the glass prism into one crisp brilliant focused light beam that shoots rightward out of the prism and strikes the front face of the white porcelain cube, smoothly illuminating the cube with a radiant sapphire-white glow. Zero cuts, no sudden flashes, pure physical optics.",
      frame_images: [
        {
          type: "image_url",
          frame_type: "first_frame",
          image_url: { url: startDataUrl },
        },
        {
          type: "image_url",
          frame_type: "last_frame",
          image_url: { url: endDataUrl },
        },
      ],
      duration: 5,
      aspect_ratio: "16:9",
      resolution: RESOLUTION,
    }),
  });

  if (!vidCreateRes.ok) {
    throw new Error(
      `Video API Fehler (${vidCreateRes.status}): ${await vidCreateRes.text()}`
    );
  }

  const job = await vidCreateRes.json();
  const pollUrl =
    job.polling_url || `https://openrouter.ai/api/v1/videos/${job.id}`;

  for (let attempt = 0; attempt < 60; attempt++) {
    await new Promise((r) => setTimeout(r, 10000));
    const pollRes = await fetch(pollUrl, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
    const statusData = await pollRes.json();
    const status = String(
      statusData.status || statusData.state || ""
    ).toLowerCase();
    console.log(`  [ki-kundensupport-loop.mp4] Status: ${status}`);

    if (status === "completed" || status === "succeeded") {
      const videoUrl =
        statusData.unsigned_urls?.[0] ||
        statusData.urls?.[0] ||
        statusData.video_url ||
        statusData.output?.[0]?.url ||
        statusData.output?.url;
      if (!videoUrl) {
        throw new Error(
          `Keine Video-URL in Antwort: ${JSON.stringify(statusData)}`
        );
      }
      const dlHeaders = videoUrl.includes("openrouter.ai")
        ? { Authorization: `Bearer ${API_KEY}` }
        : {};
      let vidRes = await fetch(videoUrl, { headers: dlHeaders });
      if (!vidRes.ok && vidRes.status === 401) {
        vidRes = await fetch(videoUrl, {
          headers: { Authorization: `Bearer ${API_KEY}` },
        });
      }
      if (!vidRes.ok) {
        throw new Error(`Video-Download fehlgeschlagen (${vidRes.status})`);
      }
      const buf = Buffer.from(await vidRes.arrayBuffer());
      if (buf.length < 50_000) {
        throw new Error(`Video zu klein (${buf.length} Bytes)`);
      }
      fs.writeFileSync(outVideoPath, buf);
      console.log(
        `[OK] Neue Prisma-Animation gespeichert: ${outVideoPath} (${(buf.length / 1024 / 1024).toFixed(2)} MB)`
      );
      return;
    }
    if (status === "failed" || status === "error") {
      throw new Error(`Video-Job fehlgeschlagen: ${JSON.stringify(statusData)}`);
    }
  }
  throw new Error("Timeout bei ki-kundensupport-loop.mp4");
}

async function generateEmailV2Transition() {
  const endImgPath = path.join(ASSETS_DIR, "section-email-entlastung-v2.png");
  const startImgPath = path.join(
    ASSETS_DIR,
    "section-email-entlastung-v2-start.png"
  );
  const outVideoPath = path.join(ASSETS_DIR, "email-entlastung-loop-v2.mp4");

  const emailEndPrompt = `Wide 16:9 high-end European editorial studio photograph on a dark royal-blue honed slate architectural desk in crisp morning daylight: on the left side, a busy stack of crisp white minimalist folded paper envelopes representing many incoming emails; in the center, a sleek translucent royal-blue optical glass sorting bridge; on the right side, a neat prepared white reply envelope resting on a matte white porcelain tray beside a circular brushed silver and royal-blue glass approval button, while a natural human hand entering gracefully from the lower-right edge gently presses the circular approval button with one index finger, lighting up a crisp luminous sapphire-blue confirmation ring around the button. Ultra-clean architectural corporate photography, zero text, zero letters, zero logos, zero watermarks.`;

  // 1) Zielbild (Human-in-the-Loop 1-Klick-Freigabe) erzeugen
  if (FORCE || !fs.existsSync(endImgPath)) {
    console.log(
      "[NANO BANANA 3] Generiere section-email-entlastung-v2.png (E-Mail-Stapel + 1-Klick-Freigabe)..."
    );
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: OPENROUTER_HEADERS,
      body: JSON.stringify({
        model: "google/gemini-nano-banana-3",
        modalities: ["image", "text"],
        image_config: { aspect_ratio: "16:9" },
        messages: [
          { role: "user", content: [{ type: "text", text: emailEndPrompt }] },
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`Email-V2 End-Frame Fehler (${res.status}): ${await res.text()}`);
    }
    const data = await res.json();
    const url = extractBase64Image(data);
    if (!url) throw new Error("Kein Bild für section-email-entlastung-v2.png");
    fs.writeFileSync(endImgPath, Buffer.from(url.split(",")[1], "base64"));
    console.log(`[OK] Gespeichert: ${endImgPath}`);
  }

  const endDataUrl = `data:image/png;base64,${fs.readFileSync(endImgPath).toString("base64")}`;

  // 2) Start-Frame per Image-to-Image erzeugen (unaufgeräumtere Briefe links, Hand schwebt noch über dem unbeleuchteten Button)
  if (FORCE || !fs.existsSync(startImgPath)) {
    console.log(
      "[NANO BANANA 3] Generiere section-email-entlastung-v2-start.png (Ausgangszustand vor Freigabe)..."
    );
    const editRes = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: OPENROUTER_HEADERS,
        body: JSON.stringify({
          model: "google/gemini-nano-banana-3",
          modalities: ["image", "text"],
          image_config: { aspect_ratio: "16:9" },
          messages: [
            {
              role: "user",
              content: [
                { type: "image_url", image_url: { url: endDataUrl } },
                {
                  type: "text",
                  text: "Edit this exact photograph while keeping the EXACT same camera angle, dark slate desk, royal-blue glass bridge, porcelain tray, circular silver button position, and morning lighting: make the stack of white envelopes on the left slightly taller and more scattered (before sorting), leave the porcelain tray on the right with the prepared envelope sliding halfway out from the royal-blue glass bridge, lift the human hand slightly higher hovering just above the circular button without touching it yet, and turn OFF the glowing blue confirmation ring around the circular button so it is unlit before being pressed. Zero text, zero letters, zero logos.",
                },
              ],
            },
          ],
        }),
      }
    );
    if (!editRes.ok) {
      throw new Error(`Email-V2 Start-Frame Fehler (${editRes.status}): ${await editRes.text()}`);
    }
    const editData = await editRes.json();
    const startUrl = extractBase64Image(editData);
    if (!startUrl) throw new Error("Kein Bild für section-email-entlastung-v2-start.png");
    fs.writeFileSync(startImgPath, Buffer.from(startUrl.split(",")[1], "base64"));
    console.log(`[OK] Gespeichert: ${startImgPath}`);
  }

  const startDataUrl = `data:image/png;base64,${fs.readFileSync(startImgPath).toString("base64")}`;

  // 3) HappyWan Start -> End Animation (Briefe sortieren sich durch Glasbrücke -> Hand drückt Freigabe-Button)
  console.log(
    `[HAPPYWAN ${RESOLUTION}] Starte Start->End E-Mail Human-in-the-Loop Animation (email-entlastung-loop-v2.mp4)...`
  );
  const vidCreateRes = await fetch("https://openrouter.ai/api/v1/videos", {
    method: "POST",
    headers: OPENROUTER_HEADERS,
    body: JSON.stringify({
      model: "alibaba/happywan",
      prompt:
        "Completely locked static camera, zero camera movement, ultra-smooth silky motion starting immediately from frame 1: the scattered white paper envelopes on the left smoothly organize and a crisp prepared white reply envelope glides effortlessly through the translucent royal-blue glass bridge onto the white porcelain tray on the right; at the same time, the human hand gracefully lowers and gently presses the circular brushed silver approval button with one index finger, smoothly lighting up the bright luminous sapphire-blue confirmation ring around the button. Clean tactile studio motion, zero cuts, no flashes.",
      frame_images: [
        {
          type: "image_url",
          frame_type: "first_frame",
          image_url: { url: startDataUrl },
        },
        {
          type: "image_url",
          frame_type: "last_frame",
          image_url: { url: endDataUrl },
        },
      ],
      duration: 5,
      aspect_ratio: "16:9",
      resolution: RESOLUTION,
    }),
  });

  if (!vidCreateRes.ok) {
    throw new Error(`Video API Fehler (${vidCreateRes.status}): ${await vidCreateRes.text()}`);
  }

  const job = await vidCreateRes.json();
  const pollUrl =
    job.polling_url || `https://openrouter.ai/api/v1/videos/${job.id}`;

  for (let attempt = 0; attempt < 60; attempt++) {
    await new Promise((r) => setTimeout(r, 10000));
    const pollRes = await fetch(pollUrl, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
    const statusData = await pollRes.json();
    const status = String(statusData.status || statusData.state || "").toLowerCase();
    console.log(`  [email-entlastung-loop-v2.mp4] Status: ${status}`);

    if (status === "completed" || status === "succeeded") {
      const videoUrl =
        statusData.unsigned_urls?.[0] ||
        statusData.urls?.[0] ||
        statusData.video_url ||
        statusData.output?.[0]?.url ||
        statusData.output?.url;
      if (!videoUrl) throw new Error(`Keine Video-URL: ${JSON.stringify(statusData)}`);
      const dlHeaders = videoUrl.includes("openrouter.ai")
        ? { Authorization: `Bearer ${API_KEY}` }
        : {};
      let vidRes = await fetch(videoUrl, { headers: dlHeaders });
      if (!vidRes.ok && vidRes.status === 401) {
        vidRes = await fetch(videoUrl, {
          headers: { Authorization: `Bearer ${API_KEY}` },
        });
      }
      if (!vidRes.ok) throw new Error(`Download fehlgeschlagen (${vidRes.status})`);
      const buf = Buffer.from(await vidRes.arrayBuffer());
      if (buf.length < 50_000) throw new Error(`Video zu klein (${buf.length} Bytes)`);
      fs.writeFileSync(outVideoPath, buf);
      console.log(
        `[OK] Neue E-Mail-V2 Animation gespeichert: ${outVideoPath} (${(buf.length / 1024 / 1024).toFixed(2)} MB)`
      );
      return;
    }
    if (status === "failed" || status === "error") {
      throw new Error(`Video-Job fehlgeschlagen: ${JSON.stringify(statusData)}`);
    }
  }
  throw new Error("Timeout bei email-entlastung-loop-v2.mp4");
}

async function main() {
  if (KI_PRISM) {
    await generateKiPrismTransition();
    return;
  }
  if (EMAIL_V2) {
    await generateEmailV2Transition();
    return;
  }
  if (!VIDEOS_ONLY) {
    // Bilder parallel erzeugen für schnelle Laufzeit
    await Promise.all(ASSETS.map((asset) => generateImage(asset)));
  }
  if (!IMAGES_ONLY) {
    // Videos parallel starten und pollen
    await Promise.all(ASSETS.map((asset) => generateVideo(asset)));
  }
  console.log("Alle Royal-Blue Assets & Animationen fertig!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
