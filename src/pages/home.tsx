import { MainLayout } from "@/layout"
import { isHtmxRequest } from "@/lib/utils"
import { Hono } from "hono"

export const homeApp = new Hono()

homeApp.get("/", (c) => {
  return c.html(
    <MainLayout htmx={isHtmxRequest(c.req)}>
      <div class="w-full h-full flex flex-col justify-center gap-8 container mx-auto p-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            class="card hover:bg-accent cursor-pointer"
            hx-trigger="click"
            hx-get="/vocabulary"
            hx-push-url="true"
            hx-target="#main-content"
          >
            <header>
              <h2>Vocabulaire</h2>
              <p>Apprendre les vocabulaires anglais avec les cartes mémoire</p>
            </header>
          </div>
          <div class="card hover:bg-accent cursor-pointer">
            <header>
              <h2>Traduire les textes</h2>
              <p>Traduire les textes anglais en français</p>
            </header>
          </div>
        </div>
      </div>
    </MainLayout>,
  )
})
