FROM node:19.5.0-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm config set strict-ssl=false
RUN set NODE_TLS_REJECT_UNAUTHORIZED=0
RUN npm config set registry http://registry.npmjs.org/  
RUN npm config set legacy-peer-deps true
RUN npm install --force
COPY . .
RUN npm run build

FROM fholzer/nginx-brotli:v1.12.2

WORKDIR /etc/nginx
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 443
CMD ["nginx", "-g", "daemon off;"]