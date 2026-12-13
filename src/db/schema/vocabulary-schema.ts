import { user } from "@/db/schema/auth-schema"
import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core"

export const wordTable = sqliteTable("word", {
  rank: integer().primaryKey(),
  en_word: text().notNull(),
  en_sentence: text().notNull(),
  fr_word: text().notNull(),
  fr_sentence: text().notNull(),
})

export const userWordTable = sqliteTable(
  "user_word",
  {
    user_id: text()
      .notNull()
      .references(() => user.id),
    word_rank: integer()
      .notNull()
      .references(() => wordTable.rank),
    interval_days: integer().notNull(),
    next_review_at: integer().notNull(),
  },
  (t) => [
    primaryKey({
      columns: [t.user_id, t.word_rank],
    }),
  ],
)
