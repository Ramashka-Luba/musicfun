import * as z from "zod"
import { loginResponseSchema, meResponseSchema } from "@/features/auth/model/auth.schema.ts"

export type MeResponse = z.infer<typeof meResponseSchema>
export type LoginResponse = z.infer<typeof loginResponseSchema>

//Args
export type LoginArgs = {
  code: string
  redirectUri: string
  rememberMe: boolean
  accessTokenTTL?: string // e.g. "2h"
}

// export type MeResponse = {
//   userId: string
//   login: string
// }
//
// export type LoginResponse = {
//   refreshToken: string
//   accessToken: string
// }
//
