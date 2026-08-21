# Base Image
FROM node:18-alpine

# Working directory
WORKDIR /usr/src/app

# Copy dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose App Port
EXPOSE 3000

# Start App
CMD ["npm", "start"]