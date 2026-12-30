import type { IncomingMessage } from 'node:http'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/** Serves the Netlify function under `npm run dev`, so the Netlify CLI isn't needed. */
function localFunction(): Plugin {
  return {
    name: 'local-generate-function',
    configureServer(server) {
      Object.assign(process.env, loadEnv('development', process.cwd(), ''))
      server.middlewares.use('/api/generate', async (req: IncomingMessage, res) => {
        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk as Buffer)
        const { default: handler } = await server.ssrLoadModule('/netlify/functions/generate.ts')
        const response: Response = await handler(
          new Request('http://localhost/api/generate', {
            method: req.method,
            headers: { authorization: req.headers.authorization ?? '' },
            body: chunks.length ? Buffer.concat(chunks) : undefined,
          }),
        )
        res.statusCode = response.status
        res.setHeader('Content-Type', 'application/json')
        res.end(await response.text())
      })
    },
  }
}

export default defineConfig({ plugins: [react(), localFunction()] })
