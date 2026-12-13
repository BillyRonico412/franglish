import { Code2, LogOut } from "@lucide/hono"
import { PropsWithChildren } from "hono/jsx"

export const Layout = (
  props: PropsWithChildren & {
    htmx: boolean
  },
) => {
  if (props.htmx) {
    return <>{props.children}</>
  }
  return (
    <html class="dark">
      <head>
        <title>Franglish</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="/static/output.css" />
        <script defer src="/static/htmx.js"></script>
        <script defer src="/static/alpine.js"></script>
      </head>
      <body>{props.children}</body>
    </html>
  )
}

export const MainLayout = (
  props: PropsWithChildren & {
    htmx: boolean
  },
) => {
  if (props.htmx) {
    return <>{props.children}</>
  }
  return (
    <Layout htmx={false}>
      <main class="w-dvw h-dvh flex flex-col overflow-hidden">
        <div class="border-b">
          <nav class="flex items-center p-4 container mx-auto">
            <a
              hx-get="/home"
              hx-push-url="true"
              hx-target="#main-content"
              class="text-lg font-bold cursor-pointer"
            >
              Franglish
            </a>
            <div class="ml-auto flex items-center gap-2">
              <a href="https://www.ronico-billy.fr">
                <button class="btn" data-variant="outline" data-size="icon">
                  <Code2 />
                </button>
              </a>
              <button class="btn" data-size="icon" hx-delete="/login">
                <LogOut />
              </button>
            </div>
          </nav>
        </div>
        <div class="flex-1" id="main-content">
          {props.children}
        </div>
      </main>
    </Layout>
  )
}
