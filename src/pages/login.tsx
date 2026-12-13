import { Layout } from "@/layout"
import { auth } from "@/lib/auth"
import { isHtmxRequest } from "@/lib/utils"
import { LogIn } from "@lucide/hono"
import { Hono } from "hono"
import { HTTPException } from "hono/http-exception"

export const loginApp = new Hono()

loginApp.get("/", (c) => {
  return c.html(
    <Layout htmx={isHtmxRequest(c.req)}>
      <div class="w-screen h-screen flex flex-col items-center justify-center">
        <div class="flex flex-col items-center gap-4">
          <p>Bienvenue sur Franglish !</p>
          <form method="post" action="/login">
            <button class="btn" type="submit">
              <LogIn />
              Se connecter avec Google
            </button>
          </form>
        </div>
      </div>
    </Layout>,
  )
})

loginApp.post("/", async (c) => {
  const { headers, response } = await auth.api.signInSocial({
    body: {
      provider: "google",
      callbackURL: "/home",
    },
    headers: c.req.raw.headers,
    returnHeaders: true,
  })
  if (!response.url) {
    throw new HTTPException(400, {
      message: "Failed to get Google sign-in URL",
    })
  }
  for (const cookie of headers.getSetCookie()) {
    c.header("Set-Cookie", cookie, { append: true })
  }
  return c.redirect(response.url, 303)
})

loginApp.delete("/", async (c) => {
  const { headers } = await auth.api.signOut({
    headers: c.req.raw.headers,
    returnHeaders: true,
  })
  for (const cookie of headers.getSetCookie()) {
    c.header("Set-Cookie", cookie, { append: true })
  }
  c.header("HX-Redirect", "/login")
  return c.body(null, 200)
})
