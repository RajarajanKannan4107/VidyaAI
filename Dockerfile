FROM node:22-alpine
ENV NODE_OPTIONS=--no-warnings
WORKDIR /app

COPY package.json ./
COPY vidya-ai-mcp/package.json ./vidya-ai-mcp/package.json
COPY vidya-ai-mcp/package-lock.json ./vidya-ai-mcp/package-lock.json
COPY vidya-ai-mcp/tsconfig.json ./vidya-ai-mcp/tsconfig.json
COPY vidya-ai-mcp/src ./vidya-ai-mcp/src
COPY vidya-ai-mcp/README.md ./vidya-ai-mcp/README.md
COPY vidya-ai-mcp/idea-brief.txt ./vidya-ai-mcp/idea-brief.txt
COPY vidya-ai-mcp/nitro-brand.json ./vidya-ai-mcp/nitro-brand.json
COPY vidya-ai-mcp/nitro-studio.json ./vidya-ai-mcp/nitro-studio.json
COPY vidya-ai-mcp/.env.example ./vidya-ai-mcp/.env.example
COPY vidya-ai-mcp/.env ./vidya-ai-mcp/.env

RUN npm install --prefix ./vidya-ai-mcp
RUN npm --prefix ./vidya-ai-mcp run build

CMD ["npm", "--prefix", "./vidya-ai-mcp", "run", "start:prod"]
