# NarostackDigital Frontend

A complete frontend-only IT services and software product website built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Fix if npm fails on Mac

If `npm install` fails with `Exit handler never called`, run:

```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm run dev
```

This project intentionally does not include `node_modules`. Vercel will install dependencies automatically during deployment.
