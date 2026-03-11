# Stage 1: Build the React Application
FROM node:20-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Build Vite project
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy pure output from local build state to Nginx serve state
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
