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

## Contact form delivery

The enquiry form on `/contact` and the home page works in two modes:

- **No key (default):** the visitor reviews the enquiry, then it opens as a pre-filled email in their own email app. Nothing is sent by the site, and it never shows a "sent" message.
- **With a key:** create `.env.local` with `NEXT_PUBLIC_WEB3FORMS_KEY=<your Web3Forms access key>` and restart or rebuild. Enquiries are then posted to Web3Forms, which emails them to the address the key belongs to. The form reports the real outcome and offers the email-app route if a delivery fails.

`/contact?interest=<slug>` preselects the "Interested in" field. Valid slugs: the three product slugs, `collaborations` for the GJ Global portfolio as a whole, and each GJ Global product slug in `content/gj-global.ts`.

