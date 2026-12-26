import { z } from 'jsr:@zod/zod@4.6.6'

/** Single-line text: control characters (including line breaks) become spaces. */
const line = (max: number) =>
  z.string().max(max).transform((value) => value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim())

const optionalLine = (max: number) => line(max).nullish().transform((value) => value || undefined)

export const ContactSchema = z.object({
  name: line(120).refine((value) => value.length > 0, 'Name is required'),
  email: z.string().trim().max(254).email(),
  phone: optionalLine(40),
  type: optionalLine(60),
  interest: optionalLine(60),
  message: z.string().trim().min(1).max(5000),
  // Hidden on the form, so only automated tools fill it in.
  website: z.string().max(500).nullish(),
})

/** Far above the largest valid enquiry; anything bigger is refused unread. */
export const MAX_BODY_BYTES = 32_000

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
