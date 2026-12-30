import { ApiError, GoogleGenAI, ThinkingLevel } from '@google/genai'
import { z } from 'zod'
import { generateRequestSchema, testSchema, type GenerateRequest } from '../../src/shared/api.ts'
import { verifyUser } from '../auth.ts'
import { PROMPTS } from '../prompts.ts'

export const config = { path: '/api/generate' }

export type Deps = {
  verify: (authorization: string | null) => Promise<string | null>
  generate: (request: GenerateRequest) => Promise<string | undefined>
}

async function callGemini({ mode, text, image }: GenerateRequest): Promise<string | undefined> {
  const response = await new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }).models.generateContent({
    model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
    contents: [{ text: `İçerik:\n${text}` }, ...(image ? [{ inlineData: image }] : [])],
    config: {
      systemInstruction: PROMPTS[mode],
      maxOutputTokens: 8192,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      ...(mode === 'test' && {
        responseMimeType: 'application/json',
        responseJsonSchema: z.toJSONSchema(testSchema),
      }),
    },
  })
  return response.text
}

export function createHandler({ verify, generate }: Deps) {
  return async (req: Request): Promise<Response> => {
    const fail = (status: number, message: string) => Response.json({ message }, { status })

    if (req.method !== 'POST') return fail(405, 'Yalnızca POST isteği kabul edilir.')
    if (!(await verify(req.headers.get('authorization')))) return fail(401, 'Lütfen tekrar giriş yapın.')

    const parsed = generateRequestSchema.safeParse(await req.json().catch(() => null))
    if (!parsed.success) return fail(400, 'Geçersiz istek.')

    try {
      const text = await generate(parsed.data)
      if (!text?.trim()) throw new Error('The model returned no text')
      if (parsed.data.mode !== 'test') return Response.json({ text })
      return Response.json(testSchema.parse(JSON.parse(text)))
    } catch (error) {
      if (error instanceof ApiError && error.status === 429) {
        return fail(429, 'AI servisi şu anda yoğun. Lütfen biraz sonra tekrar deneyin.')
      }
      console.error('Generation failed:', error instanceof Error ? error.message : error)
      return fail(502, 'AI yanıtı oluşturulamadı. Lütfen tekrar deneyin.')
    }
  }
}

export default createHandler({
  verify: (authorization) => verifyUser(authorization, process.env.VITE_FIREBASE_PROJECT_ID ?? ''),
  generate: callGemini,
})
