FROM node:18-alpine AS builder

WORKDIR /app

# Copy root package files
COPY package.json ./
COPY turbo.json ./
COPY tsconfig.json ./

# Copy workspace packages
COPY packages/shared ./packages/shared
COPY apps/web-gateway ./apps/web-gateway

# Install dependencies
RUN npm install

# Build shared package first
WORKDIR /app/packages/shared
RUN npm install && npm run build

# Build web-gateway
WORKDIR /app/apps/web-gateway
RUN npm install && npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Copy built shared package
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/packages/shared/package.json ./packages/shared/

# Copy built app
COPY --from=builder /app/apps/web-gateway/dist ./dist
COPY --from=builder /app/apps/web-gateway/package.json ./

# Copy node_modules from root (workspace setup)
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3001

CMD ["node", "dist/main"]

