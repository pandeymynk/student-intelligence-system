# Frontend Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

ARG VITE_API_URL=http://localhost:5000

COPY package*.json ./
RUN npm ci

COPY . .
RUN VITE_API_URL=${VITE_API_URL} npm run build

# Production stage with Nginx
FROM nginx:alpine

WORKDIR /usr/share/nginx/html

COPY --from=builder /app/dist .

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Create non-root user for nginx
RUN addgroup -g 101 nginx-app && adduser -D -u 101 -G nginx-app nginx-app

USER nginx-app

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
