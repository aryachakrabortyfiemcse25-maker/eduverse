# EduVerse LearnSphere - Next.js

This is a Next.js counterpart of the EduVerse LearnSphere educational platform.

## Features

- 🎓 AI-powered learning platform
- 📚 Interactive courses and lectures
- 📝 Document locker with password protection
- ✅ To-do list management
- 🎥 Video lecture player with note-taking
- 🤖 AI chatbot assistant
- 🌙 Dark/Light theme support
- 🎨 Animated subject-themed backgrounds

## Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Create a `.env.local` file in the root directory and add:

```
OPENAI_API_KEY=your_openai_api_key_here
```

This enables the AI chatbot functionality through the API route.

## Project Structure

- `/app` - Next.js 14 App Router pages and layouts
- `/components` - Reusable React components
- `/app/api` - API routes (OpenAI proxy)
- `/styles` - Global styles and CSS modules
- `/public` - Static assets

## Technologies

- Next.js 14 (App Router)
- React 18
- TypeScript
- CSS Modules
