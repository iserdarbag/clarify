import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ApiError } from '@google/genai'
import { SignJWT, generateKeyPair } from 'jose'
import { verifyUser } from '../netlify/auth.ts'
import { createHandler, type Deps } from '../netlify/functions/generate.ts'
import { scoreTest, type TestQuestion } from '../src/shared/api.ts'

const question: TestQuestion = {
  question: 'Suyun formülü nedir?',
  options: ['H2O', 'CO2', 'O2', 'NaCl', 'CH4'],
  correctAnswer: 'A',
  explanation: 'İki hidrojen ve bir oksijen atomu vardır.',
}

function post(body: unknown, deps: Partial<Deps> = {}) {
  const handler = createHandler({ verify: async () => 'user-1', generate: async () => 'Yanıt', ...deps })
  return handler(new Request('http://localhost/api/generate', { method: 'POST', body: JSON.stringify(body) }))
}

test('signed-out callers never reach the model', async () => {
  let called = false
  const response = await post(
    { mode: 'summary', text: 'metin' },
    { verify: async () => null, generate: async () => ((called = true), 'x') },
  )
  assert.equal(response.status, 401)
  assert.equal(called, false)
})

test('returns text for a summary', async () => {
  const response = await post({ mode: 'summary', text: 'metin' })
  assert.deepEqual(await response.json(), { text: 'Yanıt' })
})

test('rejects unknown modes, empty text and oversized text', async () => {
  for (const body of [{ mode: 'other', text: 'a' }, { mode: 'summary', text: ' ' }, { mode: 'summary', text: 'a'.repeat(50_001) }]) {
    assert.equal((await post(body)).status, 400)
  }
})

test('returns a generated test only if every question is complete', async () => {
  const request = { mode: 'test', text: 'metin' }
  const good = await post(request, { generate: async () => JSON.stringify({ questions: [question] }) })
  assert.deepEqual(await good.json(), { questions: [question] })

  const fourOptions = { ...question, options: question.options.slice(1) }
  const bad = await post(request, { generate: async () => JSON.stringify({ questions: [fourOptions] }) })
  assert.equal(bad.status, 502)
})

test('passes a rate limit on as 429', async () => {
  const generate = async () => {
    throw new ApiError({ message: 'quota', status: 429 })
  }
  assert.equal((await post({ mode: 'question', text: 'soru' }, { generate })).status, 429)
})

test('accepts only unexpired Firebase tokens issued for this project', async () => {
  const { publicKey, privateKey } = await generateKeyPair('RS256')
  const stranger = await generateKeyPair('RS256')
  const sign = (project: string, expires: string, key = privateKey) =>
    new SignJWT({})
      .setProtectedHeader({ alg: 'RS256' })
      .setSubject('user-1')
      .setAudience(project)
      .setIssuer(`https://securetoken.google.com/${project}`)
      .setExpirationTime(expires)
      .sign(key)
  const verify = async (token: string) => verifyUser(`Bearer ${token}`, 'clarify', async () => publicKey)

  assert.equal(await verify(await sign('clarify', '1h')), 'user-1')
  assert.equal(await verify(await sign('other-project', '1h')), null)
  assert.equal(await verify(await sign('clarify', '-1h')), null)
  assert.equal(await verify(await sign('clarify', '1h', stranger.privateKey)), null)
  assert.equal(await verifyUser(null, 'clarify'), null)
})

test('scores a test by question position', () => {
  assert.equal(scoreTest([question, question, question], { 0: 'A', 1: 'B' }), 1)
})
