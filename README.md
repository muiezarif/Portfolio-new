# muiezarif.com

Personal site for Muiez Arif: MVPs for founders and fractional CTO work.

Built with Next.js (Pages Router), TypeScript and CSS Modules.

## Run locally

```bash
npm install
cp .env.example .env.local   # add your Resend key
npm run dev                  # http://localhost:3000
```

## Where things live

- `lib/site.ts` – contact details, booking link, social links
- `data/projects.ts` – every project and case study (home, portfolio and /work pages)
- `pages/api/contact.ts` – contact form, sends email through Resend
- `pages/api/cv.ts` – generates the PDF CV
- `public/sitemap.xml` – add a line when you publish a new case study

## Environment variables

| Name | What it's for |
|---|---|
| `RESEND_API_KEY` | Sends contact-form emails |
| `CONTACT_TO_EMAIL` | Where enquiries are delivered |
| `CONTACT_FROM_EMAIL` | Optional sender, once your domain is verified in Resend |
