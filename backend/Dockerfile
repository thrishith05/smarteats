FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install --only=production
COPY src ./src
CMD ["node", "src/server.js"]
