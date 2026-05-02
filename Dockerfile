FROM node:20-alpine AS base

WORKDIR /app

# Only copy dependency manifests first for better layer caching.
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

# Run as non-root user for better container security.
USER node

CMD ["node", "src/server.js"]
