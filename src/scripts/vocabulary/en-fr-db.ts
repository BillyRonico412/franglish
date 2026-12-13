import { db } from "@/db/db"
import { wordTable } from "@/db/schema/vocabulary-schema"
import enFr from "@/scripts/vocabulary/en-fr.json"
import { InferInsertModel } from "drizzle-orm"

const words: InferInsertModel<typeof wordTable>[] = []

for (let i = 0; i < enFr.length; i++) {
  const item = enFr[i]
  words.push({
    rank: i + 1,
    en_sentence: item.enSentence,
    fr_sentence: item.frSentence,
    en_word: item.en,
    fr_word: item.fr,
  })
}

await db.insert(wordTable).values(words).onConflictDoNothing()
