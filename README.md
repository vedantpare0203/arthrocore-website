# Arthrocore Public Website

Static marketing and legal compliance website for **Arthrocore**, built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and `lucide-react`.

## 1. Fill in Company Details (`src/lib/company.ts`)

All company, contact, grievance officer, and domain details live in a single file:

- `src/lib/company.ts`

Replace every `REPLACE_*` value in `COMPANY` with your real company details before publishing:

- `legalName` — Registered Private Limited company name
- `cin` — Corporate Identification Number
- `address` — Registered office address
- `centreAddress` — Physiotherapy centre address
- `phone` — Support phone number
- `email` — Support email address
- `hours` — Working hours
- `city` — City for legal jurisdiction (Courts at `<city>`)
- `foundedYear` — Year founded
- `grievanceOfficer.name`, `email`, `phone` — Grievance Officer details
- `siteUrl` — Production domain (e.g. `https://arthrocore.in`)

## 2. Check for Remaining Placeholders

Run the placeholder check script to verify no `REPLACE_` strings remain anywhere in `src/`:

```bash
npm run check
```

- Exits with code `1` and lists every file and line containing `REPLACE_` if any are still present.
- Exits with code `0` once all placeholders are replaced.
- Note: `npm run check` is intentionally separate from `npm run build`.

## 3. Local Development & Production Build

```bash
npm install
npm run dev
```

To create and verify a production build locally:

```bash
npm run build
npm run start
```

## 4. Deploy to Vercel

1. Push the `arthrocore-website/` directory to a Git repository (GitHub, GitLab, or Bitbucket).
2. In [Vercel](https://vercel.com), click **Add New Project** and import the repository.
3. Set the **Root Directory** to `arthrocore-website` (if this folder is inside a larger repo).
4. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.

## 5. Adding a Custom Domain Later

1. In Vercel, open your project **Settings -> Domains** and add your custom domain (e.g. `arthrocore.in`).
2. Update your DNS records at your domain registrar as instructed by Vercel.
3. Update `siteUrl` in `src/lib/company.ts` to your live `https://...` domain so canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt` point to the custom domain.
4. Commit and redeploy.

## 6. Enabling the Google Play Store Link

When the Arthrocore app is live on Google Play:

1. Open `src/lib/company.ts` and set `PLAY_STORE_URL` to your Google Play listing URL.
2. Update the "Get the app" button in `src/app/page.tsx` from a disabled button to an `<a href={PLAY_STORE_URL}>` link.
