import { LoggedContext } from "@/context"
import { MainLayout } from "@/layout"
import { isHtmxRequest } from "@/lib/utils"
import { Home } from "@/pages/vocabulary/home/home"
import { Result } from "@/pages/vocabulary/session/result"
import { Session } from "@/pages/vocabulary/session/session"
import {
  createVocabularySession,
  getSessionWords,
  pushUserResponse,
  submitUserSession,
  vocabularySessions,
} from "@/pages/vocabulary/utils"
import { Hono } from "hono"
import { HTTPException } from "hono/http-exception"

export const vocabularyApp = new Hono<LoggedContext>()

vocabularyApp.get("/", async (c) => {
  return c.html(
    <MainLayout htmx={isHtmxRequest(c.req)}>
      <Home />
    </MainLayout>,
  )
})

vocabularyApp.get("/session", async (c) => {
  const userId = c.get("session").user.id
  const sessionWords = await getSessionWords()
  vocabularySessions[userId] = createVocabularySession(sessionWords)
  const word = vocabularySessions[userId].words[0]
  return c.html(
    <MainLayout htmx={isHtmxRequest(c.req)}>
      <div class="w-full h-full mx-auto p-4" id="session-content">
        <Session word={word} />
      </div>
    </MainLayout>,
  )
})

vocabularyApp.put("/session", async (c) => {
  const responseQuery = c.req.query("response")
  const response = responseQuery === "true"
  const userId = c.get("session").user.id

  const session = vocabularySessions[userId]
  if (!session) {
    throw new HTTPException(404, {
      message: "No vocabulary session found for user",
    })
  }

  const { finished } = pushUserResponse({ userId, response })
  if (finished) {
    const responses = vocabularySessions[userId].responses
    await submitUserSession({ userId })
    return c.html(<Result responses={responses} />)
  } else {
    return c.html(<Session word={session.words[session.index]} />)
  }
})
