# Awais portfolio

## Run
Install Node.js 20 or newer, then in this folder:

    npm install
    npm run dev

Open http://localhost:3000. Check a production build with `npm run build`.

## Add your content
- Put photos/screenshots in `public/images`, then update the paths (portrait and projects: `app/data.ts`; others: `app/page.tsx`).
- Add LinkedIn, project and repo links in `app/data.ts`.
- CV: save it as `public/cv.pdf` and set `cv: "/cv.pdf"`.
- Check project tags and journey entries are true for you.

## Deploy (Vercel)
Push the folder to GitHub, import the repo at vercel.com, and click Deploy.

The contact form opens the visitor's email app; it does not send by itself.
