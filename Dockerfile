FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun x tailwindcss -i src/css/input.css -o static/output.css --minify

FROM oven/bun:1-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json /app/tsconfig.json /app/drizzle.config.ts ./
COPY --from=build /app/src ./src
COPY --from=build /app/static ./static
COPY --from=build /app/drizzle ./drizzle
RUN mkdir -p /app/data && chown -R bun:bun /app/data
USER bun
VOLUME /app/data
EXPOSE 8080
CMD ["sh", "-c", "bun x --bun drizzle-kit migrate && bun run src/scripts/vocabulary/en-fr-db.ts && bun run src/main.tsx"]
