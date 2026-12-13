import { Context } from "@/context"
import { db } from "@/db/db"
import { env } from "@/lib/env"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { createMiddleware } from "hono/factory"
import * as authSchema from "@/db/schema/auth-schema"

export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema: authSchema,
  }),
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },
})

export const sessionMiddleware = createMiddleware<Context>(async (c, next) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  })
  if (!session) {
    return c.redirect("/login")
  }
  c.set("session", session)
  await next()
})
