# offscript
`npm install && npm run dev`. Write: `npm run new -- "Title" "Topic"`, edit the .mdx in /content, commit, push — Vercel redeploys.
Topics are defined in lib/site.ts. Set NEXT_PUBLIC_SITE_URL on Vercel for RSS links. Social links: components/Footer.tsx.
Images: put files in /public and use ![alt](/file.jpg) in any article.
