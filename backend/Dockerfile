FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install --production

COPY . .

# Create uploads directory just in case it's not created by code
RUN mkdir -p uploads

EXPOSE 5001

CMD ["npm", "start"]
