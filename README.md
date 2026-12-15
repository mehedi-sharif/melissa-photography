# Melissa Marks Photography

An Astro site styled with Tailwind CSS. The original six ZIPs stay in the local project folder. The source files include the photos and fonts used by the site.

## Run locally

1. Use Node.js 24.4.1 and install the packages with `npm ci`.
2. Run `npm run dev` and open `/melissa-photography/` on the local address it prints.
3. Run `npm run check` for code checks and `npm run build` to build the static site in `dist/`.
4. Run `npm run preview` and open `/melissa-photography/` to check the build.

| Page | Route |
| --- | --- |
| Home | `/melissa-photography/` |
| Services | `/melissa-photography/services/` |
| Packages and pricing | `/melissa-photography/packages/` |
| Portfolio | `/melissa-photography/portfolio/` |
| About Melissa | `/melissa-photography/about/` |
| Start a project | `/melissa-photography/contact/` |

## GitHub Pages

The target is [mehedi-sharif.github.io/melissa-photography](https://mehedi-sharif.github.io/melissa-photography/). The workflow in `.github/workflows/pages.yml` runs only when started by hand. It installs from the lockfile and publishes the contents of `dist/`.

For a future release, the repository's Pages source must be set to **GitHub Actions**. The private repository needs a GitHub plan that supports Pages. The site at the target address would be public. [GitHub Pages settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Inquiry form

The form prepares a draft in the visitor's email app. The exports supplied no form service, booking link, or WhatsApp number. The consultation button uses the listed phone number.
