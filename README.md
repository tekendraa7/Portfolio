# tekendrabhandari.com.np

Personal portfolio of Tekendra Bhandari, built with **Next.js (App Router) + TypeScript** and deployed on **Vercel**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (what Vercel runs)
npm run typecheck
```

Requires Node.js 20.9 or newer.

## Folder structure

```
content/blog/        Blog posts as Markdown files (one file = one post)
public/
  certificates/      Certificate PDFs
  cv/                Put Tekendra_Bhandari_CV.pdf here
  images/            Profile photo, logo, favicons
src/
  app/               Routes: one folder per page (about/, portfolio/, blog/[slug]/ ...)
    layout.tsx       Shared shell: fonts, dock navigation, footer, site-wide SEO
    globals.css      Design system (liquid glass, aurora background, components)
    sitemap.ts       /sitemap.xml (pages + published posts)
    robots.ts        /robots.txt
    manifest.ts      /manifest.webmanifest
    og/route.tsx     Social preview images: /og?title=...
  components/        Reusable UI (Dock, Footer, Notifications, ProjectCard ...)
  data/              All site content as typed data — edit these to update the site
  lib/               Blog loader, Markdown renderer, SEO helpers
```

## Updating content

| To change…            | Edit                          |
| --------------------- | ----------------------------- |
| Name, email, links    | `src/data/site.ts`            |
| Projects              | `src/data/projects.ts`        |
| Skills                | `src/data/skills.ts`          |
| Roadmap               | `src/data/roadmap.ts`         |
| Certificates          | `src/data/certificates.ts` (+ PDF in `public/certificates/`) |
| Education, interests  | `src/data/education.ts`       |

### Publishing a blog post

1. Open (or create) a file in `content/blog/`, e.g. `introduction-to-nmap.md`. The file name becomes the URL: `/blog/introduction-to-nmap`.
2. Write the post in Markdown below the front matter.
3. Change `draft: true` to `draft: false`.

Drafts appear on `/blog` as "Coming soon" but get no page and stay out of the sitemap, so search engines never see empty posts.

### Adding the CV

Save the PDF as `public/cv/Tekendra_Bhandari_CV.pdf`. The download button on `/cv` appears automatically on the next deploy.

## SEO

- Every page is statically rendered HTML with its own title, description and canonical URL.
- Open Graph / Twitter images are generated per page.
- Structured data: `Person`, `WebSite`, `BreadcrumbList`, `BlogPosting`, credentials and projects.
- Old URLs (`/html/*.html`, `/assets/...`) permanently redirect to the new ones (`next.config.ts`).

After deploying, submit `https://tekendrabhandari.com.np/sitemap.xml` in Google Search Console.
