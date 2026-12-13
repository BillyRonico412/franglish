import z from "zod"

export const enFrSchema = z.object({
  en: z.string(),
  enSentence: z.string(),
  fr: z.string(),
  frSentence: z.string(),
})

export type EnFr = z.infer<typeof enFrSchema>
