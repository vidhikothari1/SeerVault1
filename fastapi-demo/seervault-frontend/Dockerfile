# Step 1: Build the React app
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Step 2: Serve using Nginx (Cloud Run compatible)
FROM nginx:1.25-alpine

# Copy built files from React
COPY --from=build /app/build /usr/share/nginx/html

# Install envsubst (for runtime variable substitution)
RUN apk add --no-cache gettext

# Template nginx config that references ${PORT}
RUN echo 'server { \
    listen 8080; \
    server_name _; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Expose Cloud Run's expected port
EXPOSE 8080

# Start nginx normally
CMD ["nginx", "-g", "daemon off;"]
