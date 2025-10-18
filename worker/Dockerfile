FROM node:trixie-slim AS builder

WORKDIR /app

COPY package*.json ./
COPY tsconfig.json ./
RUN npm install
RUN npm install typescript

COPY . .

RUN npx tsc -b

FROM node:trixie-slim

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist

CMD ["node", "./dist/index.js"]