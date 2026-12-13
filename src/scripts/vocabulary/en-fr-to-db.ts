import { db } from "@/db/db"
import { wordTable } from "@/db/schema/vocabulary-schema"
import enFrList from "@/scripts/vocabulary/en-fr.json"
import { InferInsertModel } from "drizzle-orm"

const dbRows: InferInsertModel<typeof wordTable>[] = []

for (let i = 0; i < enFrList.length; i++) {
  const enFr = enFrList[i]
  dbRows.push({
    rank: i + 1,
    en_word: enFr.en,
    en_sentence: enFr.enSentence,
    fr_word: enFr.fr,
    fr_sentence: enFr.frSentence,
  })
}

await db.insert(wordTable).values(dbRows)

console.log("Inserted rows:", dbRows.length)
