# Personal Webpage

Personal webpage built with Astro, featuring multilingual support (EN/PT/FR) and a minimalist design.

## 🚀 Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Curriculum PDFs

Keep the `cv` and `webpage` checkouts in the same parent directory and install dependencies in both. Run `pnpm sync:cv` from `webpage` to build the three language versions in `cv` and copy the generated PDFs to `public/cvs/`. Run `pnpm build` to verify the site with the updated files.

## 📦 Deployment

This site is automatically deployed to GitHub Pages via GitHub Actions when pushing to the `main` branch.

The site will be available at: `https://ze-alves-figueiroa.github.io/webpage/`

## 🛠️ Tech Stack

- [Astro](https://astro.build) - Static site generator
- [Tailwind CSS](https://tailwindcss.com) - Styling
- TypeScript - Type safety
