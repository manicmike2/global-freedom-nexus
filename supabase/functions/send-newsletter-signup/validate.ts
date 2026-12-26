import { z } from 'jsr:@zod/zod@4.6.6'

export const SignupSchema = z.object({
  email: z.string().trim().max(254).email(),
  // Hidden on the form, so only automated tools fill it in.
  website: z.string().max(500).nullish(),
})

/** Far above the largest valid signup; anything bigger is refused unread. */
export const MAX_BODY_BYTES = 4_000
