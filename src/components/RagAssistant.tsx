"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  FileText,
  Loader2,
  Mic,
  PhoneOff,
  Volume2,
} from "lucide-react";
import { SUGGESTED_RAG_QUESTIONS } from "@/data/knowledge-base";
import { LiveVoiceOrb } from "@/components/LiveVoiceOrb";

interface SourceItem {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  score: number;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: SourceItem[];
  viaVoice?: boolean;
}

type LiveState = "closed" | "connecting" | "listening" | "thinking" | "speaking";

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Guten Tag! Drücken Sie auf „Live sprechen“ oder auf die 3D-Klangkugel rechts, um direkt per Stimme mit mir zu reden. Unten finden Sie typische Beispielfragen zum Ausprobieren.",
};

function downsampleTo16kPcmBase64(
  float32: Float32Array,
  inputRate: number
): string {
  const targetRate = 16000;
  let samples: Float32Array;
  if (inputRate === targetRate) {
    samples = float32;
  } else {
    const ratio = inputRate / targetRate;
    const outLength = Math.floor(float32.length / ratio);
    samples = new Float32Array(outLength);
    for (let i = 0; i < outLength; i++) {
      const start = Math.floor(i * ratio);
      const end = Math.min(float32.length, Math.floor((i + 1) * ratio));
      let sum = 0;
      for (let j = start; j < end; j++) sum += float32[j];
      samples[i] = end > start ? sum / (end - start) : float32[start];
    }
  }

  const pcm16 = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    pcm16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }

  const bytes = new Uint8Array(pcm16.buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(b64: string): Float32Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const view = new DataView(bytes.buffer);
  const count = Math.floor(bytes.byteLength / 2);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    out[i] = view.getInt16(i * 2, true) / 32768;
  }
  return out;
}

export function RagAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Gemini Live Voice State
  const [liveState, setLiveState] = useState<LiveState>("closed");
  const [liveCaptionUser, setLiveCaptionUser] = useState("");
  const [liveCaptionAssistant, setLiveCaptionAssistant] = useState("");
  const [pendingSources, setPendingSources] = useState<SourceItem[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const captureCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const playCtxRef = useRef<AudioContext | null>(null);
  const nextPlayTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const pendingSourcesRef = useRef<SourceItem[]>([]);
  const audioLevelRef = useRef<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, liveCaptionUser, liveCaptionAssistant]);

  const stopPlayback = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {}
    }
    activeSourcesRef.current = [];
    if (playCtxRef.current) {
      nextPlayTimeRef.current = playCtxRef.current.currentTime;
    }
  }, []);

  const schedulePcmAudio = useCallback((b64Pcm: string, rate = 24000) => {
    let ctx = playCtxRef.current;
    if (!ctx || ctx.state === "closed") {
      // Natives Browser-SampleRate nutzen (48 kHz etc.) – Web Audio resampled 24 kHz sauber in Hardware
      ctx = new AudioContext();
      playCtxRef.current = ctx;
      nextPlayTimeRef.current = ctx.currentTime;
    }
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const floats = base64Pcm16ToFloat32(b64Pcm);
    if (!floats.length) return;

    // RMS-Pegel der KI-Stimme für die 3D-Klangkugel berechnen
    let sumSq = 0;
    for (let i = 0; i < floats.length; i += 4) sumSq += floats[i] * floats[i];
    const rms = Math.sqrt(sumSq / Math.max(1, floats.length / 4));
    audioLevelRef.current = Math.min(1, Math.max(audioLevelRef.current, rms * 4.2));

    const buffer = ctx.createBuffer(1, floats.length, rate);
    buffer.getChannelData(0).set(floats);

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);

    const now = ctx.currentTime;
    const startAt = Math.max(now + 0.02, nextPlayTimeRef.current);
    src.start(startAt);
    nextPlayTimeRef.current = startAt + buffer.duration;

    activeSourcesRef.current.push(src);
    src.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter(
        (item) => item !== src
      );
    };
  }, []);

  const stopLiveSession = useCallback(() => {
    stopPlayback();

    try {
      processorRef.current?.disconnect();
    } catch {}
    processorRef.current = null;

    try {
      void captureCtxRef.current?.close();
    } catch {}
    captureCtxRef.current = null;

    if (micStreamRef.current) {
      for (const track of micStreamRef.current.getTracks()) track.stop();
      micStreamRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {}
      wsRef.current = null;
    }

    setLiveCaptionUser("");
    setLiveCaptionAssistant("");
    setLiveState("closed");
  }, [stopPlayback]);

  useEffect(() => {
    return () => {
      stopLiveSession();
    };
  }, [stopLiveSession]);

  const startLiveSession = async () => {
    if (liveState !== "closed") {
      stopLiveSession();
      return;
    }

    setError(null);
    setLiveState("connecting");
    setLiveCaptionUser("");
    setLiveCaptionAssistant("");

    try {
      // 1) Audio-Ausgabe-Kontext SOFORT im Nutzer-Klick entsperren (natives SampleRate für Windows/Bluetooth)
      const playCtx = new AudioContext();
      await playCtx.resume();
      playCtxRef.current = playCtx;
      nextPlayTimeRef.current = playCtx.currentTime;

      // 2) Mikrofon anfordern
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
        },
      });
      micStreamRef.current = stream;

      // 3) WebSocket zum Gemini Live Relay öffnen (Lokal: Port 3036, HTTPS-Produktion: /live-ws über Caddy)
      const isLocal =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1";
      const wsPort = process.env.NEXT_PUBLIC_LIVE_WS_PORT || "3036";
      const wsProto = window.location.protocol === "https:" ? "wss" : "ws";
      const wsUrl = isLocal
        ? `${wsProto}://${window.location.hostname}:${wsPort}/ws`
        : `${wsProto}://${window.location.host}/live-ws`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        // Mikrofon-Capture starten (16 kHz PCM16 mono)
        const captureCtx = new AudioContext();
        captureCtxRef.current = captureCtx;
        const source = captureCtx.createMediaStreamSource(stream);
        const processor = captureCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (event) => {
          if (ws.readyState !== WebSocket.OPEN) return;
          const channelData = event.inputBuffer.getChannelData(0);
          // Mikrofon-Pegel für die 3D-Klangkugel berechnen
          let sumSq = 0;
          for (let i = 0; i < channelData.length; i += 4) {
            sumSq += channelData[i] * channelData[i];
          }
          const micRms = Math.sqrt(sumSq / Math.max(1, channelData.length / 4));
          audioLevelRef.current = Math.min(
            1,
            Math.max(audioLevelRef.current, micRms * 5.5)
          );

          const b64 = downsampleTo16kPcmBase64(
            channelData,
            captureCtx.sampleRate
          );
          ws.send(JSON.stringify({ type: "audio", pcm: b64 }));
        };

        source.connect(processor);
        processor.connect(captureCtx.destination);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(String(event.data));
          if (msg.type === "state") {
            setLiveState(msg.state as LiveState);
          } else if (msg.type === "audio" && msg.pcm) {
            schedulePcmAudio(msg.pcm, msg.rate || 24000);
          } else if (msg.type === "interrupted") {
            stopPlayback();
            setLiveCaptionAssistant("");
          } else if (msg.type === "sources" && Array.isArray(msg.sources)) {
            const srcs = msg.sources as SourceItem[];
            pendingSourcesRef.current = srcs;
            setPendingSources(srcs);
          } else if (msg.type === "caption") {
            if (msg.who === "user") {
              if (msg.done && msg.text) {
                setLiveCaptionUser("");
                setMessages((prev) => [
                  ...prev,
                  {
                    id: `live-u-${Date.now()}-${Math.random()}`,
                    role: "user",
                    content: msg.text,
                    viaVoice: true,
                  },
                ]);
              } else {
                setLiveCaptionUser(msg.text || "");
              }
            } else if (msg.who === "assistant") {
              if (msg.done && msg.text) {
                setLiveCaptionAssistant("");
                const usedSources = pendingSourcesRef.current.length
                  ? [...pendingSourcesRef.current]
                  : undefined;
                pendingSourcesRef.current = [];
                setPendingSources([]);
                setMessages((prev) => [
                  ...prev,
                  {
                    id: `live-a-${Date.now()}-${Math.random()}`,
                    role: "assistant",
                    content: msg.text,
                    sources: usedSources,
                    viaVoice: true,
                  },
                ]);
              } else {
                setLiveCaptionAssistant(msg.text || "");
              }
            }
          } else if (msg.type === "error") {
            setError(msg.message || "Fehler bei der Live-Verbindung.");
            stopLiveSession();
          }
        } catch {}
      };

      ws.onerror = () => {
        setError(
          "Verbindung zum Gemini-Live-Server (Port 3036) fehlgeschlagen. Läuft der Live-Relay?"
        );
        stopLiveSession();
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          stopLiveSession();
        }
      };
    } catch (err) {
      setError(
        err instanceof Error
          ? `Mikrofon oder Live-Start fehlgeschlagen: ${err.message}`
          : "Mikrofonzugriff wurde verweigert."
      );
      stopLiveSession();
    }
  };

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    // Wenn Live aktiv ist, direkt per Gemini Live beantworten lassen (gesprochen!)
    if (liveState !== "closed" && wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: "text", text: trimmed }));
      return;
    }

    setError(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const historyPayload = nextMessages
        .filter((m) => m.id !== "welcome")
        .slice(-4)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = (await res.json()) as {
        answer?: string;
        sources?: SourceItem[];
        error?: string;
      };

      if (!res.ok || !data.answer) {
        throw new Error(data.error || "Antwort konnte nicht geladen werden.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.answer!,
          sources: data.sources,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Es ist ein Verbindungsfehler aufgetreten."
      );
    } finally {
      setLoading(false);
    }
  };

  const liveStatusText: Record<LiveState, string> = {
    closed: "Bereit für Live-Sprachgespräch (Stimme: Charon)",
    connecting: "Verbinde mit Gemini Live…",
    listening: "Live aktiv · Hört zu – stellen Sie einfach Ihre Frage",
    thinking: "Schlägt in den Unternehmensinfos nach…",
    speaking: "Spricht live (Sie können jederzeit unterbrechen)",
  };

  const isLive = liveState !== "closed";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Linke Spalte: Gemini Live Voice + Text-Chat */}
      <div className="flex flex-col border border-[#d8e2f0] bg-white lg:col-span-7">
        {/* Live-Voice Kopfleiste */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d8e2f0] bg-[#eff5fd] px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-display text-sm font-bold text-[#0f1b33]">
                Gemini Live Kundensupport (RAG)
              </p>
              {isLive && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e4db7] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  <Volume2 className="h-3 w-3" aria-hidden="true" />
                  LIVE
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-[#52627a]">
              {liveStatusText[liveState]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void startLiveSession()}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
              isLive
                ? "bg-rose-600 text-white hover:bg-rose-700"
                : "bg-[#1e4db7] text-white hover:bg-[#163a8a]"
            }`}
          >
            {liveState === "connecting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Verbinde…
              </>
            ) : isLive ? (
              <>
                <PhoneOff className="h-4 w-4" aria-hidden="true" />
                Gespräch beenden
              </>
            ) : (
              <>
                <Mic className="h-4 w-4" aria-hidden="true" />
                Live sprechen
              </>
            )}
          </button>
        </div>

        {/* Nachrichten & Live-Untertitel */}
        <div
          ref={scrollContainerRef}
          className="flex h-[360px] flex-col gap-3.5 overflow-y-auto px-5 py-5"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[88%] px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#1e4db7] text-white"
                    : "border border-[#d8e2f0] bg-[#eff5fd] text-[#0f1b33]"
                }`}
              >
                <p className="whitespace-pre-line">{msg.content}</p>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 border-t border-[#d8e2f0] pt-2.5">
                    <p className="text-xs font-semibold text-[#52627a]">
                      Quellen aus der Wissensbasis:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {msg.sources.map((src) => (
                        <span
                          key={src.id}
                          className="inline-flex items-center gap-1 border border-[#cbd8eb] bg-white px-2.5 py-1 text-xs font-medium text-[#1e4db7]"
                        >
                          <FileText className="h-3 w-3" aria-hidden="true" />
                          {src.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Live-Untertitel während gesprochen wird */}
          {liveCaptionUser && (
            <div className="flex flex-col items-end">
              <div className="max-w-[88%] bg-[#1e4db7]/80 px-4 py-2.5 text-sm italic text-white">
                {liveCaptionUser}
              </div>
            </div>
          )}

          {liveCaptionAssistant && (
            <div className="flex flex-col items-start">
              <div className="max-w-[88%] border border-[#1e4db7]/40 bg-[#eff5fd] px-4 py-2.5 text-sm text-[#0f1b33]">
                {liveCaptionAssistant}
                {pendingSources.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {pendingSources.map((src) => (
                      <span
                        key={src.id}
                        className="inline-flex items-center gap-1 bg-white px-2 py-0.5 text-[11px] font-medium text-[#1e4db7]"
                      >
                        <FileText className="h-3 w-3" aria-hidden="true" />
                        {src.title}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {(loading || liveState === "thinking") && (
            <div className="inline-flex items-center gap-2 text-xs text-[#52627a]">
              <Loader2
                className="h-4 w-4 animate-spin text-[#1e4db7]"
                aria-hidden="true"
              />
              Durchsuche Wissensbasis und formuliere Antwort…
            </div>
          )}

          {error && (
            <div className="border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs text-rose-800">
              {error}
            </div>
          )}
        </div>

        {/* Beispiel-Fragen (ohne Text-Eingabefeld / Senden-Button) */}
        <div className="border-t border-[#d8e2f0] bg-[#eff5fd]/60 px-5 py-4">
          <p className="mb-2 text-xs font-semibold text-[#52627a]">
            {isLive
              ? "Beispiel-Fragen (zum Nachsprechen oder Anklicken im Live-Gespräch):"
              : "Typische Fragen, die Sie mir live stellen können:"}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_RAG_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => void sendQuestion(q)}
                className="border border-[#cbd8eb] bg-white px-3 py-1.5 text-xs text-[#0f1b33] transition-colors hover:border-[#1e4db7] hover:text-[#1e4db7] disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rechte Spalte (Mobil oben für sofortigen 1-Tipp-Start): Audio-reaktive 3D-Klangkugel */}
      <div className="order-first lg:order-last lg:col-span-5">
        <LiveVoiceOrb
          liveState={liveState}
          audioLevelRef={audioLevelRef}
          onToggleLive={() => void startLiveSession()}
        />
      </div>
    </div>
  );
}
