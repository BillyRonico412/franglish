import { Buttons } from "@/pages/vocabulary/session/buttons"
import { Card } from "@/pages/vocabulary/session/card"
import { WordType } from "@/pages/vocabulary/utils"
import { House } from "@lucide/hono"

export const Session = (props: { word: WordType }) => {
  return (
    <div class="w-full h-full flex flex-col justify-center-safe items-center-safe gap-8">
      <h1 class="text-xl font-bold">Session de vocabulaire</h1>
      <div class="flex flex-col items-center gap-8">
        <Card word={props.word} />
        <Buttons />
      </div>
      <button
        class="btn"
        data-variant="ghost"
        hx-get="/"
        hx-push-url="true"
        hx-target="#main-content"
      >
        <House />
        Retour à l'accueil
      </button>
    </div>
  )
}
