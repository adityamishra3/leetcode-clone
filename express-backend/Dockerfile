FROM node:20 AS builder

WORKDIR /app

COPY package*.json ./
COPY tsconfig*.json ./

RUN npm install
COPY ./src ./src

RUN npx tsc -b

FROM node:20 
WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev
COPY --from=builder ./app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/index.js"]