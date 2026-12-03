# Little Layer, cake studio landing (demo template)

All page content (name, phone, hours, menu, team, reviews, cake flavors) lives in
`src/content/site.ts`. To make a site for a new client, edit that file only.

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Build
    npm run build      # static site in ./out

## Deploy to Cloudflare Pages
Workers & Pages → Create → Pages → Connect to Git → pick this repo.
- Build command: `npm run build`
- Output directory: `out`
- Environment variable (optional): `NEXT_PUBLIC_WEB3FORMS_KEY` — free key from
  web3forms.com, sends order requests to the bakery's email. Without it the form
  runs in demo mode.

## Deploy to GitHub Pages (demos)
Build with `NEXT_PUBLIC_RELATIVE_ASSETS=1 npm run build` so assets load from a
subfolder, then publish `./out`.

## Before going live for a real client
Set `isDemo: false` in `site.ts` and replace the placeholder team and reviews.
