# RemoteGharTech

A responsive React, Vite and Tailwind CSS website for RemotegharTech.

## Start locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy with Vercel

The project is configured for Vercel in `vercel.json`:

- Framework: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- SPA routes are rewritten to `index.html`

For GitHub-connected deployment:

1. Import the existing `RAJA4652/RemoteGharTech` repository in the Vercel dashboard.
2. Confirm the detected Vite preset and the build settings above.
3. Add `VITE_EMAILJS_PUBLIC_KEY` in Vercel Project Settings under Environment Variables.
4. Deploy from the `main` branch, or the repository's default branch.

Vercel will create production and preview deployments automatically for pushes and pull requests after the GitHub integration is connected. Do not commit private keys; `VITE_EMAILJS_PUBLIC_KEY` is a public client-side value.

## Project structure

- `src/components/` - shared header, footer, background and contact form
- `src/pages/` - Home, Services, About, Pricing, Contact and Terms pages
- `src/App.jsx` - application routes
- `src/index.css` - Tailwind setup and existing global design styles
- `styles.css` - shared website design and responsive styles
- `assets/` - images and icons

## Contact form

The contact form uses EmailJS. Create a `.env` file and add:

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The service ID and template ID are configured in `src/components/ContactForm.jsx`.
