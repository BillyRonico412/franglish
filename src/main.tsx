import { auth, sessionMiddleware } from "@/lib/auth"
import { homeApp } from "@/pages/home"
import { loginApp } from "@/pages/login"
import { vocabularyApp } from "@/pages/vocabulary/vocabulary"
import { serveStatic } from "@hono/bun"
import { Hono } from "hono"
import { logger } from "hono/logger"

const app = new Hono()

app.use(logger())

app.use("/static/*", serveStatic({ root: "./" }))
app.all("/api/auth/*", (c) => auth.handler(c.req.raw))

app.route("/login", loginApp)
app.get("/", (c) => c.redirect("/home"))

app.use(sessionMiddleware)
app.route("/home", homeApp)
app.route("/vocabulary", vocabularyApp)

export default {
  port: 8080,
  fetch: app.fetch,
}
