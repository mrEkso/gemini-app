<div align="center">
  <h1>✨ Gemini Aura Chat</h1>
  <p>Современный чат на React + Vite с потоковой генерацией ответов Gemini</p>
  <img width="100%" alt="Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

---

## О проекте

Gemini Aura Chat — это SPA-приложение на React + TypeScript, которое подключается к API Google Gemini через SDK `@google/genai` и поддерживает потоковую подгрузку ответа. Интерфейс выполнен в стиле «glassmorphism» с Tailwind CDN. Проект собран на Vite, готов к локальному запуску и деплою.

## Стек

- React 19, React DOM 19
- TypeScript 5
- Vite 6
- @google/genai (официальный SDK)
- Tailwind (через CDN)

## Возможности

- Потоковая генерация ответа: сообщение ассистента наполняется по мере получения чанков
- Управление состоянием чата и «новым диалогом»
- Разделение на компоненты: `Header`, `ChatWindow`, `MessageInput`, `WelcomeScreen`, `ChatMessage`, `LoadingIndicator`

## Скрипты

- `npm run dev` — запуск в режиме разработки (Vite Dev Server)
- `npm run build` — сборка продакшн-бандла
- `npm run preview` — предпросмотр собранного билда

## Требования

- Node.js 18+
- Активный ключ Gemini API

## Установка и запуск

1. Установите зависимости:

   ```bash
   npm install
   ```

2. Создайте файл окружения `.env.local` в корне проекта (он уже добавлен в `.gitignore`) и укажите ключ:

   ```env
   GEMINI_API_KEY=ВАШ_КЛЮЧ_GEMINI
   ```

3. Запустите приложение в dev-режиме:

   ```bash
   npm run dev
   ```

4. Откройте в браузере адрес, который выведет Vite (по умолчанию `http://localhost:3000`).

## Как это работает

- Конфигурация Vite: `vite.config.ts` — подключает плагин React и прокидывает `GEMINI_API_KEY` в `define` как `process.env.API_KEY`/`process.env.GEMINI_API_KEY`.
- Подключение к Gemini: `services/geminiService.ts` использует `@google/genai`, создаёт чат `ai.chats.create({ model: 'gemini-2.5-flash', ... })`.
- Главная логика UI: `App.tsx` — хранит сообщения в состоянии, открывает поток через `sendMessageStream` и построчно дописывает ответ бота.
- Корневой HTML: `index.html` — Tailwind через CDN, Import Map для CDN-версий React/SDK (для локальной разработки используется установленные зависимости из `package.json`).

## Структура проекта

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
└─ .env.local (в .gitignore)
```

## Настройка окружения

- Файл `.env.local` должен содержать переменную `GEMINI_API_KEY`.
- В `vite.config.ts` ключ пробрасывается как:

  ```ts
  define: {
    'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
  }
  ```

## Частые проблемы и решения

- «This JSX tag requires the module path 'react/jsx-runtime' to exist…»
  - Убедитесь, что установлены зависимости: `npm install`.
  - В `tsconfig.json` опция `"jsx": "react-jsx"` уже включена.
  - Для React 19 типы встроены, отдельные пакеты `@types/react` и `@types/react-dom` не нужны. Если вы их устанавливали ранее — удалите, затем переустановите зависимости.
  - Если IDE кэширует ошибки, перезапустите её и перезапустите Vite.

- «API_KEY environment variable not set» (из `services/geminiService.ts`)
  - Проверьте, что в `.env.local` задан `GEMINI_API_KEY` и после изменения вы перезапустили `npm run dev`.

## Деплой

- Статические хостинги (Vercel/Netlify):
  - Установить переменную окружения `GEMINI_API_KEY` в настройках проекта.
  - Команда сборки: `npm run build`, директория билда: `dist`.

## Лицензия

MIT — используйте свободно в учебных и продакшн-целях.

