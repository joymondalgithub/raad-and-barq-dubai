This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Local service imagery

The hero and service-card image paths are defined in `src/data/siteData.ts` and point to WebP files under `public/images/`. Keep these filenames stable when replacing imagery; `ManagedMediaImage` displays a branded placeholder if an asset is missing or fails to load.

Prepare documentary-style photos from Dubai/UAE apartment, villa, and commercial jobs, crop them to suit the card's landscape aspect ratio, and export as WebP. The hero image should show a partition and loft-bed installation in progress. The new paths are currently populated from the closest available local project images; replace those starter images with matching job photos at the same paths rather than changing the code mapping.

Required paths:

- `hero-bg.webp`
- `service-partition-nondrill.webp`
- `service-partition-storage.webp`
- `service-loft-bed.webp`
- `service-room-partition.webp`
- `service-partition-wall.webp`
- `service-partition-room.webp`
- `service-aluminum-glass.webp`
- `service-partition-remove.webp`
- `service-doors-carpentry.webp`
- `service-carpentry.webp`
- `service-flat-renovation.webp`
- `service-painting.webp`
- `service-wallpaper.webp`
- `service-ac-ducting.webp`
- `service-ac-service.webp`
- `service-electrical.webp`
- `service-plumbing.webp`
- `service-shower.webp`
- `service-cctv.webp`
- `service-maintenance.webp`
- `service-trades-all.webp`
