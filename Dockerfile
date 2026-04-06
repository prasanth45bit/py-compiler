FROM node:18

# Install Python
RUN apt-get update && apt-get install -y python3

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
