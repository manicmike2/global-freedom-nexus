import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { MAX_BODY_BYTES, SignupSchema } from './validate.ts'

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
  if (!RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not configured')
    return json({ error: 'Email service not configured' }, 500)
  }

  try {
    const raw = await req.text()
    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return json({ error: 'Request is too long' }, 413)

    let body: unknown
    try {
      body = JSON.parse(raw)
    } catch {
      return json({ error: 'Invalid request' }, 400)
    }

    const parsed = SignupSchema.safeParse(body)
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400)
    const { email, website } = parsed.data
    if (website) return json({ success: true }, 200)

    // Plain text, so nothing a visitor types can be read as markup.
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${RESEND_API_KEY}` },
      body: JSON.stringify({
        from: 'Global Freedom Capital <noreply@globalfreedomcapital.com>',
        to: ['contact@globalfreedomcapital.com'],
        subject: 'New newsletter signup',
        text: `Someone asked to receive your insights by email.\n\nEmail address: ${email}\n\nSent from the Insights page on globalfreedomcapital.com. Please add this address to your mailing list.`,
      }),
    })
    const data = await res.json()
    if (!res.ok) {
      console.error('Resend API error:', data)
      return json({ error: 'Failed to send email' }, 502)
    }

    console.log('Signup email sent:', data.id)
    return json({ success: true }, 200)
  } catch (err) {
    console.error('Unexpected error:', err)
    return json({ error: 'Internal server error' }, 500)
  }
})
