import { Hono } from 'hono'
import { logger } from 'hono/logger'
import { habitsRoute } from './routes/habits'


const app = new Hono().basePath('/api')

app.use('*', logger())

const routes = app
.get('/', (c) => {
  return c.text('Hello Hono!')
})
  .route('/habits', habitsRoute)
  

export { app }
export type AppType = typeof routes