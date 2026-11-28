# Radical Clinic Staffing — website

Marketing site built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000. For a production build, run `npm run build` and `npm start`.

## Database-free operation

No database or environment variables are required. Public content, including stats, case studies and testimonials, lives in `src/content/`; edit the files and redeploy to update it.

The database-backed admin console is disabled. Contact and candidate forms and newsletter sign-up are also disabled: the site directs visitors to email the team instead. Their API endpoints return HTTP 503 and never report a submission as saved. CVs should be attached to a direct email. Re-enabling online submissions or editable content will require an appropriately configured delivery or storage service; Vercel's ephemeral filesystem is not persistent storage.

## Deploy to Vercel

Import the repository as a Next.js project and use the default build command (`npm run build`). No database provisioning or migration command is needed. After deployment, check the public pages, email links and `/api/health`.

The replacement images in `public/images/` are AI-generated illustrations; replace them with approved brand imagery as needed.

## Copy awaiting sign-off

The `/clients` and `/candidates` copy was reconstructed from the source site's structure. The `/clients` page remains marked as draft. Home-page testimonials are placeholders. Edit the relevant files in `src/content/` before publishing approved copy.
