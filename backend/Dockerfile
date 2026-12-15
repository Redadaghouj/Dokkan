FROM node:22

WORKDIR /app

COPY package.json package-lock.json /app/

RUN npm ci

COPY src/ /app/src

CMD ["node", "src/server.ts"]