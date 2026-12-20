#!/usr/bin/env node
/**
 * Container-Entrypoint für ljds-web (LJ Digital Systems):
 * Startet sowohl den Gemini Live WebSocket Relay (Port 3036)
 * als auch den Next.js Produktionsserver (Port 3000) in einem Container.
 */
import { spawn } from "node:child_process";

const relay = spawn("node", ["scripts/live-relay.mjs"], {
  stdio: "inherit",
  env: { ...process.env, LIVE_WS_HOST: "0.0.0.0", LIVE_WS_PORT: "3036" },
});

const web = spawn("npx", ["next", "start", "-H", "0.0.0.0", "-p", "3000"], {
  stdio: "inherit",
  env: process.env,
});

function shutdown(signal) {
  relay.kill(signal);
  web.kill(signal);
  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

web.on("exit", (code) => {
  relay.kill("SIGTERM");
  process.exit(code ?? 1);
});

relay.on("exit", (code) => {
  if (code !== 0) {
    console.error(`[start-container] live-relay exited with code ${code}`);
  }
});
