FROM node:22-alpine
# ติดตั้ง openssl ที่ Prisma v6 ต้องใช้บน Alpine Linux
RUN apk add --no-cache openssl
WORKDIR /app
COPY package*.json ./
COPY prisma ./prisma/
RUN npm ci
RUN npx prisma generate
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "run", "start:prod"]