FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files and install all dependencies (including devDependencies)
COPY package*.json ./
RUN npm ci

# Copy the rest of the application
COPY . .

# Build the application
RUN npm run build

# Only install production dependencies
RUN npm ci --omit=dev && npm cache clean --force

# --- Production Image ---
FROM node:22-alpine AS production

WORKDIR /app

# Copy package files and production node_modules from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

# Copy built application from builder
COPY --from=builder /app/dist ./dist

EXPOSE 3000

# Start the application
CMD ["node", "dist/main.js"]
