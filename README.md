# Park Slope Therapy — homepage design preview

Homepage redesign concept for Park Slope Therapy, Brooklyn.
Vite + React 19 + Tailwind 4, single-file build.

## Noindex

This is a design preview, not a production site. It must not be indexed:

- `index.html` carries `robots` and `googlebot` meta tags (`noindex, nofollow`)
- `public/robots.txt` disallows all crawling
- `vercel.json` sends an `X-Robots-Tag: noindex, nofollow` header on every path

Keep all three in place on every deploy.

## Images

The 23 WebP images are inlined as base64 data URIs in
`src/assets-inline.ts` because the GitHub push tool accepts text files
only. The originals are backed up outside the repo.
