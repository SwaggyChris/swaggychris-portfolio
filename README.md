# SwaggyChris Official Portfolio

A full-scale creator portfolio website built with **Next.js**, **TypeScript**, **Framer Motion** and custom premium dark-mode styling.

## Pages

- `/` — Welcome page, about preview and community work preview
- `/about` — Personal introduction and creator identity
- `/projects` — Digital projects and ongoing initiatives
- `/contributions` — Community and creative contributions
- `/content-creation` — Featured content and YouTube archive embed
- `/community` — Official platform links

## Branding

The supplied metallic gold SwaggyChris emblem is integrated across:

- Navigation branding
- Main-page logo showcase
- Footer branding
- Browser icon and mobile touch icon

The footer includes the SwaggyChris mark, developer credit and a local Next.js logo graphic.

## Start locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customize content

Edit `data/site.ts` to update social links, description, projects, contribution cards and featured content.

The footer currently reads **Developed by SwaggyChris**. Edit `components/Footer.tsx` if a different developer name should be shown.

## Latest visual refinements

- Replaced decorative type with an Apple-style native system font stack (`-apple-system`, `BlinkMacSystemFont`, with polished fallbacks).
- Removed glow and title overlays from the metallic logo presentation.
- Updated the welcome headline to **Welcome to my Portfolio**.
- Redesigned the Next.js footer credit as a visible, animated and light/dark theme-safe badge.
