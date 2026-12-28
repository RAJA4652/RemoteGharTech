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
