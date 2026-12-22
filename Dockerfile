FROM node:26-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run test -- --watch=false 
RUN npm run build
FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=4200
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist/gestion-produits ./dist/gestion-produits
USER node
EXPOSE 4200
CMD ["node", "dist/gestion-produits/server/server.mjs"]
