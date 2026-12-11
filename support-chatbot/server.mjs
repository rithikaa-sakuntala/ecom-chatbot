import express from 'express'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getSupportReply } from './src/supportReplies.mjs'

const app = express()
const distDirectory = fileURLToPath(new URL('./dist/', import.meta.url))

app.disable('x-powered-by')
app.use(express.json({ limit: '8kb' }))

app.post('/api/chat', (request, response) => {
  const message = request.body?.message
  if (typeof message !== 'string' || !message.trim() || message.length > 1000) {
    return response.status(400).json({ error: 'Enter a message of 1 to 1000 characters.' })
  }

  return response.json({ reply: getSupportReply(message.trim()) })
})

app.use(express.static(distDirectory))
app.get('/', (_request, response) => response.sendFile(resolve(distDirectory, 'index.html')))

app.use((error, _request, response, _next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'Request body must be valid JSON.' })
  }
  if (error.status === 413) {
    return response.status(413).json({ error: 'Request body is too large.' })
  }
  return response.status(500).json({ error: 'Support is temporarily unavailable.' })
})

const port = Number(process.env.PORT ?? 3000)
app.listen(port, '0.0.0.0', () => {
  console.log(`Morrow House is listening on ${port}`)
})
