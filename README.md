# Fei Zha · Personal homepage

This site has two views: the academic homepage is the default, and the original personal space is available from the navigation or at `?view=personal`. Both views share the language preference.

## Local development

```sh
npm ci
npm run dev
npm test
npm run build
```

## Updating content

- Academic layout, profile, research interests, education, and awards: `src/academic/AcademicHome.tsx`.
- Academic styling: `src/academic/AcademicHome.module.css`.
- Publication records and the original personal-space content: `src/data/siteContent.i18n.ts`.
- Original personal-space layout: `src/app/AppShell.tsx` and `src/components/`.

The academic page uses the publication records in `siteContent.i18n.ts`. Check links and factual details when adding or editing entries. The original personal space is still rendered by `AppShell`; `src/App.tsx` selects the view based on the URL.

## GitHub Pages

The existing `.github/workflows/deploy-pages.yml` builds and deploys pushes to `master` using GitHub Actions. Vite's base path is derived from `GITHUB_REPOSITORY` so the assets work under the repository's GitHub Pages path.
