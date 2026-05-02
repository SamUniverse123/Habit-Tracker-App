import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db } from '#/db'
import { habits } from '#/db/schema'
import { requireAuth } from '../middleware/auth'

const createSchema = z.object({
  name: z.string().min(1).max(80),
  color: z.string().optional(),
  targetPerWeek: z.number().int().min(1).max(7).optional(),
})

export const habitsRoute = new Hono()
  .use('*', requireAuth)
  .get('/', async (c) => {
    const userId = c.get('userId')
    const rows = await db.select().from(habits).where(eq(habits.userId, userId))
    return c.json(rows)
  })
  .post('/', zValidator('json', createSchema), async (c) => {
    const userId = c.get('userId')
    const body = c.req.valid('json')
    const [row] = await db.insert(habits).values({ ...body, userId }).returning()
    return c.json(row, 201)
  })