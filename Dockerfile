FROM node:18-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy application files
COPY server.js .
COPY public ./public

# Expose port 3000
EXPOSE 3000

# Start the server
CMD ["npm", "start"]