FROM node:20

WORKDIR /app

# Copia só package.json e package-lock.json
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia todo o código
COPY . .

EXPOSE 3333

CMD ["npm", "run", "start:dev"]
