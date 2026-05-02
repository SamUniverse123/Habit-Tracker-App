import { createMiddleware } from 'hono/factory'
import { getSupabaseServerClient } from '#/lib/supabase/server'

type Env = { Variables: { userId: string } }

export const requireAuth = createMiddleware<Env>(async (c, next) => {
  const headers = new Headers()
  const supabase = getSupabaseServerClient(c.req.raw, headers)
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  c.set('userId', user.id)
  headers.forEach((v, k) => c.header(k, v))
  await next()
})