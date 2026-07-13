# ---- Stage 1: Build ----
FROM node:20-alpine AS build

WORKDIR /app

# Copy dependency files first for better layer caching
COPY package*.json ./
RUN npm ci

# Copy source and .env (UAT values are in .env by default)
COPY . .

# Accept build-time env vars (override .env for different environments)
ARG VITE_API_BASE_URL
ARG VITE_MOBILE_WRAPPER_URL
ARG VITE_APPLE_WALLET_URL
ARG VITE_NEO_BASE_URL
ARG VITE_BRAND
ARG VITE_DEVICE_ID
ARG VITE_KEY_SECRET
ARG VITE_COGNITO_DOMAIN
ARG VITE_COGNITO_CLIENT_ID
ARG VITE_COGNITO_REDIRECT_URI
ARG VITE_COGNITO_RESPONSE_TYPE
ARG VITE_COGNITO_SCOPE
ARG VITE_OPENOBSERVE_ENDPOINT
ARG VITE_OPENOBSERVE_USERNAME
ARG VITE_OPENOBSERVE_PASSWORD
ARG VITE_OPENOBSERVE_ORG
ARG VITE_OPENOBSERVE_STREAM
ARG VITE_ENABLE_PERF_LOGGING
ARG VITE_ENABLE_JOURNEY_LOGGING

RUN npm run build

# ---- Stage 2: Serve ----
FROM nginx:1.27-alpine

# Copy built files
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
