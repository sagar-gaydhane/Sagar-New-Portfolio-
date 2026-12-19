# Sagar Gaydhane — Portfolio

Personal portfolio website built with **React 19**, **TanStack Start**, **TanStack Router**, **Tailwind CSS v4**, and **Vite 8**, configured for deployment on **Vercel** via Nitro.

## Features

- Modern dark responsive layout across **Home**, **About**, **Services**, **Projects** (with case-study pages & filtering), **Experience**, and **Contact**.
- **Dynamic ATS Resume Generator (`/resume`)** with live editing, section toggles, **one-click vector PDF export** (`jsPDF`), **editable Word (`.doc`) export**, and print-ready A4 styling.
- **Contact Form** backed by a TanStack Start server function calling **Resend** directly.
- Security response headers configured in `src/server.ts`.

## Local Development

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:8080`.

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — build production output for Vercel (`.vercel/output`)
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint across `src/`
- `npm run format` — format files with Prettier

## Environment Variables (Vercel)

To enable contact form email delivery, configure:

- `RESEND_API_KEY` *(required)* — your [Resend](https://resend.com) API key
- `CONTACT_FROM_EMAIL` *(optional)* — verified sender address (defaults to `Portfolio Contact <onboarding@resend.dev>`)
- `CONTACT_TO_EMAIL` *(optional)* — recipient address (defaults to `gaydhanes65@gmail.com`)

## Deployment (Vercel)

Push to your connected GitHub repository and deploy on Vercel, or run `npm run build` to generate `.vercel/output`.
