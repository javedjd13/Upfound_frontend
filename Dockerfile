# Build stage
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:22-alpine
WORKDIR /app

# Install serve
RUN npm install -g serve

# Copy build files
COPY --from=builder /app/dist ./build

# Expose port 3000
EXPOSE 3000

# Run the app
CMD ["serve", "-s", "build", "-l", "3000"]
