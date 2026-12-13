import { Check, X } from "@lucide/hono"

export const Buttons = () => {
  return (
    <div class="flex items-center gap-4">
      <button
        class="btn"
        data-size="icon"
        hx-put="/vocabulary/session?response=false"
        hx-target="#session-content"
      >
        <X />
      </button>
      <button
        class="btn"
        data-size="icon"
        hx-put="/vocabulary/session?response=true"
        hx-target="#session-content"
      >
        <Check />
      </button>
    </div>
  )
}
