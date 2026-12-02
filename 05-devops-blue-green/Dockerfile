FROM node:24-alpine
WORKDIR /app
COPY package.json server.js ./
EXPOSE 3000
USER node
CMD ["npm", "start"]
