import { Play } from "@lucide/hono"

export const Home = () => {
  return (
    <div class="w-full h-full flex flex-col justify-center items-center mx-auto p-4">
      <div class="flex flex-col items-center gap-12">
        <h1 class="text-3xl font-bold">Vocabulaire</h1>
        <p class="flex flex-col gap-4 items-center">
          <span class="text-center text-balance">20 mots par session</span>
          <span class="text-center text-balance">Quelques minutes par jour.</span>
          <span class="text-center text-balance">
            Révisez au bon moment et retenez l'anglais pour de bon.
          </span>
        </p>
        <button
          class="btn"
          hx-get="/vocabulary/session"
          hx-push-url="true"
          hx-target="#main-content"
        >
          <Play />
          Commencer une session
        </button>
      </div>
    </div>
  )
}
