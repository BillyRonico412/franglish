import { WordType } from "@/pages/vocabulary/utils"

export const Card = (props: { word: WordType }) => {
  return (
    <div
      class="bg-muted p-4 w-80 h-80 select-none"
      x-data="{ face: 'en' }"
      x-on:click="face = face === 'en' ? 'fr' : 'en'"
    >
      <div x-show="face === 'en'" class="flex flex-col w-full h-full">
        <div class="text-balance text-center flex-1 flex items-center justify-center">
          {props.word.en_word}
        </div>
        <hr role="separator" class="w-full" />
        <div class="text-balance text-center flex-1 flex items-center justify-center">
          {props.word.en_sentence}
        </div>
      </div>

      <div x-show="face === 'fr'" class="flex flex-col w-full h-full">
        <div class="text-balance text-center flex-1 flex items-center justify-center">
          {props.word.fr_word}
        </div>
        <hr role="separator" class="w-full" />
        <div class="text-balance text-center flex-1 flex items-center justify-center">
          {props.word.fr_sentence}
        </div>
      </div>
    </div>
  )
}
