# Miloni Shah — Portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Lucide icons. Static, no backend, free on Vercel Hobby.

## Run locally
Requires Node.js 18.18+ (20+ recommended).

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build && npm start   # production build
```

## Edit content
Everything lives in `src/data/content.ts`:
- Personal info, summary, skills, experience, education, certifications.
- **Projects:** add `github: "https://..."` and/or `demo: "https://..."` to a project and the "soon" placeholder becomes a real link.
- `siteUrl`: set to your Vercel URL after deploying (enables canonical URL and sitemap).

Colours are in `tailwind.config.ts`; favicon is `src/app/icon.svg`.

## Resume
`public/Miloni_Shah_Resume.pdf` is a **placeholder**. Replace it with your real PDF using the same file name (or change `resumeFile` in `content.ts`).

## Deploy on Vercel (free)
1. Push this folder to a GitHub repository (`git init && git add . && git commit -m "init"`, then push).
2. Go to vercel.com, sign in with GitHub, click **Add New → Project** and import the repository.
3. Keep the detected Next.js defaults and click **Deploy**.
4. Set `siteUrl` in `src/data/content.ts` to the live URL, commit and push to redeploy.
