import { assert, assertEquals } from 'jsr:@std/assert@1'
import { ContactSchema, escapeHtml } from './validate.ts'

const valid = { name: 'Jane Doe', email: 'jane@example.com', message: 'Hello' }

Deno.test('accepts a normal enquiry', () => {
  assert(ContactSchema.safeParse(valid).success)
})

Deno.test('rejects oversized, malformed and non-text fields', () => {
  assert(!ContactSchema.safeParse({ ...valid, message: 'x'.repeat(5001) }).success)
  assert(!ContactSchema.safeParse({ ...valid, email: 'not-an-email' }).success)
  assert(!ContactSchema.safeParse({ ...valid, name: { a: 1 } }).success)
  assert(!ContactSchema.safeParse({ ...valid, name: '   ' }).success)
})

Deno.test('a name cannot add lines to the email subject', () => {
  assertEquals(ContactSchema.parse({ ...valid, name: 'Jane\r\nBcc: a@b.co' }).name, 'Jane Bcc: a@b.co')
})

Deno.test('HTML in a message is shown as text', () => {
  assertEquals(escapeHtml('<img src=x>'), '&lt;img src=x&gt;')
})
