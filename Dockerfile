FROM node:20-alpine

WORKDIR /app

# Outil Chaos (stress-ng) + dépendances
RUN apk add --no-cache stress-ng

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY . .

ENV PORT=3000
EXPOSE 3000

CMD ["node", "index.js"]
