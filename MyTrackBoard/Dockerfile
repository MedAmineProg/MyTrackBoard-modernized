# Backend container (node:20-slim keeps bcrypt's prebuilt binaries happy).
FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
