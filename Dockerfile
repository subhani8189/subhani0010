# ---------- Stage 1: Build the React app ----------
FROM node:20-alpine AS build

# Set working directory inside container
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Build the Vite app
RUN npm run build


# ---------- Stage 2: Serve using Nginx ----------
FROM nginx:alpine

# Copy built files from stage 1 to nginx folder
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

