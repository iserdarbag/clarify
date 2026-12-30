# Clarify

A study assistant for Turkish school students in grades 5 to 12. I built it on my own for ENG 493, an entrepreneurship course at Boğaziçi University, in December 2024.

A student signs in and can:

- ask a question, by typing it or uploading a photo, and get a worked solution
- ask for a lesson on a topic
- upload a PDF or text file and get a summary
- turn a file into a ten-question multiple-choice test, take it, and see the score with an explanation for each question

![A finished test, with the right and wrong answers marked](docs/test-result.png)

The interface is in Turkish. The questions in the screenshot are sample data.

## The course project

I tested interest with Instagram ads for three weeks. The landing page got 56 visitors, 17 of them clicked register and 16 signed up. That is a small sample, and I only measured sign-ups, not how much people used the app afterwards.

The course ended with a demo investor pitch: [pitch deck](docs/pitch-deck.pdf). Its budget and funding figures are a course exercise, and it includes flashcards and personalised learning, which this code doesn't have. I didn't take the project further after the course; this repository is a cleaned-up copy of its code.

## How it works

```mermaid
flowchart LR
  B[React app] -->|sign in| A[Firebase Auth]
  B -->|questions, lessons, files| D[(Firestore)]
  B -->|ID token and text or photo| F[Netlify function]
  F -->|prompt for that feature| G[Gemini]
```

- `netlify/functions/generate.ts` is the only code that talks to Gemini. It checks the student's Firebase token first, so the API key stays on the server.
- `netlify/prompts.ts` has one prompt per feature.
- `src/shared/api.ts` defines the request and the test format. Gemini has to return a test as JSON in that format, and an incomplete test is refused.
- `src/lib/documentParser.ts` reads PDFs in the browser. Only the text is sent.
- `firestore.rules` lets each student read and write only their own data.

React, TypeScript, Vite, Tailwind, Firebase, Zod.

## Limitations

- Nothing checks whether an answer is correct. Gemini can be wrong, and a student may not notice.
- There is no limit per student, so one account could use up the Gemini quota.
- Files are cut at 50,000 characters, and the app says so. Scanned PDFs have no text to read, so they don't work.
- Summaries and tests are saved, but there is no page to open old ones.

## Run it

You need Node 22.18 or later, a Gemini API key, and a Firebase project with e-mail sign-in and Firestore turned on.

```bash
npm install
cp .env.example .env   # fill in the values
npm run dev
```

Publish `firestore.rules` in the Firebase console before anyone signs up. To deploy, connect the repository to Netlify and add the same variables there.

```bash
npm test            # API checks, token checks, test format, scoring
npm run lint
npm run typecheck
npm run build
```
