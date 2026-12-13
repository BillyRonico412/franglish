import { HonoRequest } from "hono"

export const isHtmxRequest = (req: HonoRequest) => {
  return req.header("HX-Request") === "true"
}
