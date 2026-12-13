import { auth } from "@/lib/auth"

export type Context = {
  Variables: {
    session: typeof auth.$Infer.Session
  }
}

export type LoggedContext = {
  Variables: {
    session: typeof auth.$Infer.Session
  }
}
