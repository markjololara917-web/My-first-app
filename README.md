# My First App - Midterm Assignment No. 4

## Run the project

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project pages

- `/projects` - shows the project collection.
- `/projects/fateroll` - FateRoll project details.
- `/projects/soundeffect` - SoundEffect project details.
- `/projects/my-first-website` - My First Website details.
- `/projects/broken` - error screen demo.
- `/projects/anything-else` - not-found screen demo.

## Assignment answers

### 1. Why do we await params in Next.js 16?

In Next.js 16, `params` is asynchronous. We use `await` to get the slug before using it to find the correct project.

### 2. When does loading.tsx show, and when does error.tsx show?

`loading.tsx` appears while the project page is loading. `error.tsx` appears when an error happens in that part of the app.

### 3. Why must error.tsx start with "use client"?

It must be a Client Component because it uses a button click and other client-side features to try loading the page again.
