FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production DB_TYPE=sqlite DB_DATABASE=/data/aiquip.sqlite PORT=8888
COPY package.json ./
RUN npm install --legacy-peer-deps --omit=dev
COPY --from=build /app/dist ./dist
COPY --from=build /app/.env.example ./.env.example
RUN mkdir -p /data /app/uploads
EXPOSE 8888
CMD ["node", "dist/main.js"]
