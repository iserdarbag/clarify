import { testSchema, type GenerateRequest, type TestQuestion } from '../shared/api'
import { auth } from './firebase'

async function callApi(request: GenerateRequest): Promise<unknown> {
  const token = await auth.currentUser?.getIdToken()
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(request),
  })
  const body = await response.json().catch(() => null)
  if (!response.ok) throw new Error(body?.message ?? 'AI yanıtı alınamadı. Lütfen tekrar deneyin.')
  return body
}

export async function generateText(
  mode: 'question' | 'teaching' | 'summary',
  text: string,
  image?: GenerateRequest['image'],
): Promise<string> {
  return ((await callApi({ mode, text, image })) as { text: string }).text
}

export async function generateTest(text: string): Promise<TestQuestion[]> {
  return testSchema.parse(await callApi({ mode: 'test', text })).questions
}
