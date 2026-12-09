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





## Client and Server Components assignment dec 9
### 1. Which of your files are Client Components, and why?

`app/projects/project-search.tsx` is a Client Component because it uses React state to update the search results while I type. `app/projects/[slug]/favorite-button.tsx` is a Client Component because it handles the Favorite button click and updates its state. `app/projects/error.tsx` is also a Client Component because Next.js error boundaries need client-side behavior for the retry button.

### 2. Why is your `/projects` page not a Client Component?

The `/projects` page only reads the project data and renders the page structure, so it does not need browser-side state or event handlers. Keeping it as a Server Component lets the server load the project list and keeps the client-side code limited to the interactive search box.

### 3. How does the list get from the server page to the search box?
The server page imports the `projects` list from `lib/projects.ts` and passes it to `ProjectSearch` through the `projects` prop. The Client Component receives that list and filters it in the browser as the user types.