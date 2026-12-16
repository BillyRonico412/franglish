import { WordType } from "@/pages/vocabulary/utils"
import { cn } from "cn"
import { match } from "ts-pattern"

type Face = "en" | "fr"

export const Card = (props: { word: WordType }) => {
  return (
    <div class="perspective-distant" x-data="{ flipped: false }" x-on:click="flipped = !flipped">
      <div
        class="bg-muted p-4 w-80 h-80 select-none transform-3d relative transition-transform duration-500"
        x-bind:class="{ 'rotate-y-180': flipped }"
      >
        <CardFace face="en" word={props.word} />
        <CardFace face="fr" word={props.word} />
      </div>
    </div>
  )
}

const CardFace = (props: { face: Face; word: WordType }) => {
  return (
    <div
      class={cn("absolute top-0 left-0 flex flex-col w-full h-full backface-hidden", {
        "rotate-y-0": props.face === "en",
        "rotate-y-180": props.face === "fr",
      })}
    >
      <div class="text-balance text-center flex-1 flex items-center justify-center">
        {match(props.face)
          .with("en", () => props.word.en_word)
          .with("fr", () => props.word.fr_word)
          .exhaustive()}
      </div>
      <hr role="separator" class="w-full" />
      <div class="text-balance text-center flex-1 flex items-center justify-center">
        {match(props.face)
          .with("en", () => props.word.en_sentence)
          .with("fr", () => props.word.fr_sentence)
          .exhaustive()}
      </div>
    </div>
  )
}
