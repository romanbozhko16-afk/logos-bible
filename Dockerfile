FROM node:22-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json server.mjs ./
COPY data ./data
COPY public ./public
COPY scripts ./scripts

# Build full 66-book SQLite database during image build so runtime starts instantly
RUN python3 scripts/build-db.py

ENV PORT=3080
EXPOSE 3080

CMD ["node", "server.mjs"]
