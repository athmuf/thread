# Cuitin

A forum web app where users can post threads, comment, vote, filter by category, and view a leaderboard. Built as the capstone project for Dicoding's "Menjadi React Web Developer Expert" course, using the Dicoding Forum API.

**[Live demo](https://cuitin.vercel.app/)**

## Features

- Register, log in, and stay logged in after a page reload
- Create threads with a category, comment, and upvote/downvote threads and comments
- Filter threads by category and view a user leaderboard

## Tech Stack

Next.js 16 (App Router), React 19, TypeScript, Redux Toolkit, Axios, React Hook Form + Zod, Tailwind CSS, shadcn/ui, Vitest, React Testing Library, Cypress, Storybook, GitHub Actions

## Getting Started

Requires Node.js 20+.

```bash
git clone https://github.com/athmuf/thread.git
cd thread
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Testing

```bash
npx vitest run     # 50 unit and component tests
npm run ci:test    # unit tests, build, and Cypress end-to-end tests
npm run storybook  # component stories
```
