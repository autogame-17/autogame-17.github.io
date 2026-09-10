# Haoyang Zhang · Personal website

Source for <https://autogame-17.github.io/>. Next.js 16 static export with English, Chinese, and Japanese content.

## Development and verification

```bash
npm ci
npm run dev
```

```bash
npm run lint
npm test
npm run build
```

The production artifact is `out/`; serve this directory to verify the exact static site deployed to Pages. `next start` is not used for an exported site.

## Content

- `src/lib/i18n.ts`: localized biography, project descriptions, publication summaries, and career history.
- `src/lib/publications.ts`: paper titles, ordered authors, years, arXiv identifiers, and research links.
- `public/portrait-2026.jpg`: owner-provided 2026 portrait.
- `public/avatar-new.png`: preserved 2021 portrait.
- `public/evomap-logo-white.svg`: official EvoMap wordmark from `https://evomap.ai/brand/evomap-logo-white.svg`.
- `src/lib/evomap.ts`: existing build-time network-statistics fetch, supplemented by a client refresh.

Publication metadata and historical achievement provenance are recorded in [docs/content-sources.md](docs/content-sources.md). Rankings are historical achievements, not live rankings. GitHub star/fork counts are deliberately not hardcoded.

## Deployment

The `.github/workflows/nextjs.yml` workflow builds and deploys `out/` to GitHub Pages on a push to `main`. The repository's Pages source should be **GitHub Actions**, not branch-based Jekyll publishing.

After publishing, check the exact commit's workflow conclusion, then verify the public page, local image/font/script assets, all three languages, the 2026/2021 portrait switch, Scholar and paper links, and mobile layout.

## Rollback

Revert the release commit on `main` and push the revert through the same deployment workflow. Keep both portrait assets so that old versions and cached pages continue to resolve their images. Do not delete or recreate the Pages site.
