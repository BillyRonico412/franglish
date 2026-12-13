import { db } from "@/db/db"
import { userWordTable, wordTable } from "@/db/schema/vocabulary-schema"
import { addDays } from "date-fns"
import {
  and,
  asc,
  eq,
  getTableColumns,
  inArray,
  InferSelectModel,
  isNull,
  lte,
  sql,
} from "drizzle-orm"
import { HTTPException } from "hono/http-exception"
import { match, P } from "ts-pattern"

const SESSION_SUITE = [1, 3, 7, 14, 30, 60]

export const SESSION_COUNT = 20

export type WordType = InferSelectModel<typeof wordTable>
export type UserWordType = InferSelectModel<typeof userWordTable>

export type VocabularySession = {
  words: WordType[]
  responses: boolean[]
  index: number
}

export const getSessionWords = async (): Promise<WordType[]> => {
  const sessionWords = await db
    .select(getTableColumns(wordTable))
    .from(userWordTable)
    .where(lte(userWordTable.next_review_at, Date.now()))
    .innerJoin(wordTable, eq(wordTable.rank, userWordTable.word_rank))
    .orderBy(asc(userWordTable.next_review_at), asc(wordTable.rank))
    .limit(SESSION_COUNT)

  if (sessionWords.length === SESSION_COUNT) {
    return sessionWords
  }

  const remainingCount = SESSION_COUNT - sessionWords.length

  const additionalWords = await db
    .select(getTableColumns(wordTable))
    .from(wordTable)
    .leftJoin(userWordTable, eq(userWordTable.word_rank, wordTable.rank))
    .where(isNull(userWordTable.word_rank))
    .orderBy(asc(wordTable.rank))
    .limit(remainingCount)

  return [...sessionWords, ...additionalWords]
}

export const submitUserSession = async (params: { userId: string }) => {
  const session = vocabularySessions[params.userId]
  if (!session) {
    throw new HTTPException(404, {
      message: "No vocabulary session found for user",
    })
  }

  const newUserWords: UserWordType[] = []

  const currentUserWords = await db
    .select()
    .from(userWordTable)
    .where(
      and(
        eq(userWordTable.user_id, params.userId),
        inArray(
          userWordTable.word_rank,
          session.words.map((w) => w.rank),
        ),
      ),
    )

  for (let i = 0; i < session.words.length; i++) {
    const word = session.words[i]
    const isCorrect = session.responses[i]
    const userWord = currentUserWords.find((uw) => uw.word_rank === word.rank)

    const interval = match({ userWord, isCorrect })
      .with({ userWord: undefined, isCorrect: true }, () => SESSION_SUITE[1])
      .with({ userWord: undefined, isCorrect: false }, () => SESSION_SUITE[0])
      .with({ userWord: P.nonNullable, isCorrect: false }, () => SESSION_SUITE[0])
      .with({ userWord: P.nonNullable, isCorrect: true }, ({ userWord }) => {
        const nextIntervalIndex = SESSION_SUITE.indexOf(userWord.interval_days) + 1
        return SESSION_SUITE[Math.min(nextIntervalIndex, SESSION_SUITE.length - 1)]
      })
      .exhaustive()

    const newUserWord: UserWordType = {
      user_id: params.userId,
      word_rank: word.rank,
      interval_days: interval,
      next_review_at: addDays(new Date(), interval).getTime(),
    }
    newUserWords.push(newUserWord)
  }
  await db
    .insert(userWordTable)
    .values(newUserWords)
    .onConflictDoUpdate({
      target: [userWordTable.user_id, userWordTable.word_rank],
      set: {
        interval_days: sql`excluded.interval_days`,
        next_review_at: sql`excluded.next_review_at`,
      },
    })
  delete vocabularySessions[params.userId]
}

export const pushUserResponse = (params: {
  userId: string
  response: boolean
}): { finished: boolean } => {
  const { userId, response } = params
  const session = vocabularySessions[userId]
  if (!session) {
    throw new HTTPException(404, {
      message: "No vocabulary session found for user",
    })
  }
  session.responses[session.index] = response
  session.index += 1
  if (session.index >= session.words.length) {
    return { finished: true }
  }
  return { finished: false }
}

export const createVocabularySession = (words: WordType[]): VocabularySession => {
  return {
    words,
    responses: Array(words.length).fill(false),
    index: 0,
  }
}

export const vocabularySessions: Record<string, VocabularySession> = {}
