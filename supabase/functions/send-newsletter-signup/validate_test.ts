import { assert, assertEquals } from 'jsr:@std/assert@1'
import { SignupSchema } from './validate.ts'

Deno.test('accepts a normal address and trims it', () => {
  assertEquals(SignupSchema.parse({ email: ' jane@example.com ' }).email, 'jane@example.com')
})

Deno.test('rejects anything that is not one plain address', () => {
  for (const email of ['', 'nope', 'a@b', 'a@b.co\nBcc: c@d.co', 'a@b.co, c@d.co', `${'x'.repeat(250)}@b.co`, { a: 1 }]) {
    assert(!SignupSchema.safeParse({ email }).success)
  }
})
