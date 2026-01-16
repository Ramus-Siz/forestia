# Étape de construction
FROM node:20-alpine AS builder

# Installer les dépendances système requises
RUN apk add --no-cache openssl

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./
COPY prisma ./prisma/

# Installer les dépendances
RUN npm ci

# Installer Prisma CLI globalement
RUN npm install -g prisma

# Générer le client Prisma
RUN npx prisma generate

# Copier le reste du code source
COPY . .

# Construire l'application
RUN npm run build

# Étape d'exécution
FROM node:20-alpine

WORKDIR /app

# Installer les dépendances de production uniquement
COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci --only=production

# Copier les fichiers construits depuis l'étape builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Exposer le port 3000
EXPOSE 3000

# Commande de démarrage
CMD ["npm", "start"]
