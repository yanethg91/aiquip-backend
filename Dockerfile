FROM node:18-alpine
ENV TZ America/Havana
ENV NODE_ENV prod
ENV NODE_OPTIONS=--max-old-space-size=10240
COPY .npmrc.example /home/node/.npmrc
WORKDIR /home/node/app
COPY --chown=node:node package-lock.json .
COPY --chown=node:node package.json .
RUN chown -R node:node /home/node/app
USER node
RUN npm install --force \
&& yarn cache clean --force
COPY --chown=node:node . .
CMD ["sh", "-c", "yarn start:${NODE_ENV}"]

