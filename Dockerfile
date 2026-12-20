FROM node:22-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV LIVE_WS_HOST=0.0.0.0
ENV LIVE_WS_PORT=3036

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/scripts/live-relay.mjs ./scripts/live-relay.mjs
COPY --from=builder /app/scripts/start-container.mjs ./scripts/start-container.mjs

EXPOSE 3000 3036

CMD ["node", "scripts/start-container.mjs"]
