# CreatorOPS Marketing Site

Standalone Next.js 15 marketing site for CreatorOPS — landing page, privacy policy, and terms of service.

## Development

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Runs at [http://localhost:3000](http://localhost:3000) by default. Use a different port if ops-web is already on 3000:

```bash
npm run dev -- -p 3001
```

## Environment

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | URL for Launch App / Start Free Trial CTAs (default: `http://localhost:3000/login`) |

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint

## Routes

- `/` — Landing page
- `/privacy` — Privacy Policy
- `/terms` — Terms of Service
