import { House, RotateCcw } from "@lucide/hono"

export const Result = (props: { responses: boolean[] }) => {
  let nbCorrect = 0
  let nbIncorrect = 0
  for (const response of props.responses) {
    if (response) {
      nbCorrect += 1
    } else {
      nbIncorrect += 1
    }
  }
  return (
    <div class="w-full h-full flex flex-col justify-center items-center gap-6">
      <h2 class="text-2xl font-bold">Session terminée !</h2>
      <div class="grid grid-cols-2 gap-4 w-full max-w-sm">
        <div class="bg-muted flex justify-center items-center gap-2 text-center p-4">
          <span class="text-3xl font-bold text-green-600">{nbCorrect}</span>
          <span class="text-sm">Corrects</span>
        </div>
        <div class="bg-muted flex justify-center items-center gap-2 text-center p-4">
          <span class="text-3xl font-bold text-red-600">{nbIncorrect}</span>
          <span class="text-sm">Incorrects</span>
        </div>
      </div>

      <button class="btn" hx-get="/vocabulary/session" hx-push-url="true" hx-target="#main-content">
        <RotateCcw />
        Nouvelle session
      </button>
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
