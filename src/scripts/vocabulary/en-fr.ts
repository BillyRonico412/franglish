import list from "@/scripts/vocabulary/list.json"
import { enFrSchema } from "@/scripts/vocabulary/types"
import { generateText, Output } from "ai"
import { ollama } from "ai-sdk-ollama"
import cliProgress from "cli-progress"
import pLimit from "p-limit"

const prompt = (word: string) => `
You are an English-French vocabulary assistant.

Given the English word "${word}", follow these steps in order:
1. Write one short, natural, everyday English sentence (8 to 15 words) that uses the word "${word}" in its most common meaning.
2. Translate the word "${word}" into French, using the meaning it has in your sentence. For nouns, include the article (le, la, l', un, une). For verbs, give the infinitive.
3. Translate the full English sentence into natural, idiomatic French.

Return a JSON object with exactly these fields:
- "en": the English word, exactly "${word}"
- "enSentence": the English sentence from step 1
- "fr": the French translation of the word from step 2
- "frSentence": the French translation of the sentence from step 3

Respond only with the JSON object, no explanations.
`

const generateEnFrByWord = async (word: string) => {
  const { output } = await generateText({
    model: ollama("mistral"),
    prompt: prompt(word),
    output: Output.object({
      schema: enFrSchema,
    }),
  })
  return output
}

const multibar = new cliProgress.MultiBar(
  {
    clearOnComplete: false,
    hideCursor: true,
    format: "[{bar}] {percentage}% | {value}/{total}",
  },
  cliProgress.Presets.shades_classic,
)
let completed = 0
const bar = multibar.create(list.length, 0)

const limit = pLimit(32)
const tasks = list.map((word) =>
  limit(async () => {
    const result = await generateEnFrByWord(word)
    completed++
    bar.update(completed)
    return result
  }),
)

const enFrList = await Promise.all(tasks)
multibar.stop()

await Bun.write("./src/scripts/vocabulary/en-fr.json", JSON.stringify(enFrList, null, 2))
console.log("Vocabulary generation completed.")
