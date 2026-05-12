# Tahap 1: Build aplikasi (Menggunakan Node.js)
FROM node:20-alpine AS builder

# Menentukan direktori kerja di dalam container
WORKDIR /app

# Menyalin file package.json dan package-lock.json
COPY package*.json ./

# Menginstal dependensi
RUN npm install

# Menyalin seluruh source code ke dalam container
COPY . .

# Mem-build aplikasi Vite untuk production
RUN npm run build


# Tahap 2: Serve aplikasi (Menggunakan Nginx)
FROM nginx:alpine

# Menyalin hasil build dari tahap 1 ke folder Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Mengekspos port 80 (Port standar HTTP)
EXPOSE 80

# Menjalankan Nginx
CMD ["nginx", "-g", "daemon off;"]