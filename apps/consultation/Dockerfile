# syntax=docker/dockerfile:1
# Consultation site. Build from the REPO ROOT (the build needs the shared packages):
#   docker build -f apps/consultation/Dockerfile -t ryh-consultation .

ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-alpine AS build
RUN npm install -g corepack@latest && corepack enable
WORKDIR /repo
COPY . .
ARG PUBLIC_API_URL=http://localhost:8000
ARG PUBLIC_SITE_URL=http://localhost:3010
ENV PUBLIC_API_URL=$PUBLIC_API_URL
ENV PUBLIC_SITE_URL=$PUBLIC_SITE_URL
# Optional origins for links between the sites in a test environment. Empty means the default.
ARG PUBLIC_COACHING_URL=
ARG PUBLIC_CONSULTATION_URL=
ARG PUBLIC_MEDIA_URL=
ENV PUBLIC_COACHING_URL=$PUBLIC_COACHING_URL
ENV PUBLIC_CONSULTATION_URL=$PUBLIC_CONSULTATION_URL
ENV PUBLIC_MEDIA_URL=$PUBLIC_MEDIA_URL
RUN pnpm install --frozen-lockfile --ignore-scripts
RUN pnpm turbo run build --filter=@ryh/consultation...

FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime
COPY infra/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=nginx:nginx /repo/apps/consultation/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/health || exit 1
