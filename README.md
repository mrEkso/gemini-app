<div align="center">
  <h1>✨ Gemini Aura Chat</h1>
  <p>A modern React + Vite chat with streaming answers from Google Gemini</p>
  <img width="100%" alt="Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

---

## About

Gemini Aura Chat is a React + TypeScript SPA that connects to Google Gemini via the `@google/genai` SDK and supports streaming responses. The UI uses a glassmorphism style with Tailwind (CDN). Built with Vite for fast local dev and easy deploys.

## Stack

- React 19, React DOM 19
- TypeScript 5
- Vite 6
- `@google/genai` (official SDK)
- Tailwind (via CDN)

## Features

- Streaming responses: the assistant message fills in as chunks arrive
- New chat flow and message state management
- Modular components: `Header`, `ChatWindow`, `MessageInput`, `WelcomeScreen`, `ChatMessage`, `LoadingIndicator`

## Scripts

- `npm run dev` — development server (Vite)
- `npm run build` — production build
- `npm run preview` — preview the built app

## Requirements

- Node.js 18+
- A valid Gemini API key

## Setup & Run

1) Install dependencies:

```bash
npm install
```

2) Create `.env.local` in the project root (already in `.gitignore`) and set your key:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

3) Start the dev server:

```bash
npm run dev
```

4) Open the URL printed by Vite (default `http://localhost:3000`).

## How it works

- Vite config: `vite.config.ts` enables React plugin and exposes `GEMINI_API_KEY` via `define` as `process.env.API_KEY` / `process.env.GEMINI_API_KEY`.
- Gemini connection: `services/geminiService.ts` uses `@google/genai` to create a chat via `ai.chats.create({ model: 'gemini-2.5-flash', ... })`.
- Main UI logic: `App.tsx` stores messages and uses `sendMessageStream` to append assistant output as it arrives.
- Root HTML: `index.html` wires Tailwind via CDN and contains import maps; local dev uses installed `package.json` deps.

## Project structure

```
.
├─ components/
│  ├─ ChatMessage.tsx
│  ├─ ChatWindow.tsx
│  ├─ Header.tsx
│  ├─ LoadingIndicator.tsx
│  ├─ MessageInput.tsx
│  └─ WelcomeScreen.tsx
├─ services/
│  └─ geminiService.ts
├─ index.html
├─ index.tsx
├─ App.tsx
├─ types.ts
├─ vite.config.ts
├─ tsconfig.json
├─ package.json
└─ .env.local (gitignored)
```

## Environment

- `.env.local` must contain `GEMINI_API_KEY`.
- In `vite.config.ts` the key is exposed as:

```ts
define: {
  'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
  'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
}
```

## Common issues

- “This JSX tag requires the module path 'react/jsx-runtime' to exist…”
  - Ensure `npm install` completed successfully.
  - `tsconfig.json` already has `"jsx": "react-jsx"`.
  - React 19 includes built-in types; `@types/react` and `@types/react-dom` are not required and may conflict if installed.
  - Restart your IDE and Vite dev server if the error persists.

- “API_KEY environment variable not set” (from `services/geminiService.ts`)
  - Make sure `.env.local` defines `GEMINI_API_KEY` and restart `npm run dev`.

## Deploy

- Static hosts (Vercel/Netlify):
  - Configure `GEMINI_API_KEY` in project settings.
  - Build command: `npm run build`, output dir: `dist`.

## License

MIT — free to use for learning and production.

