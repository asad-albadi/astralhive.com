# Astral Hive — Website

The Astral Hive studio website, built with React 18, TypeScript, Vite, plain CSS, and Lucide icons. GitHub Pages serves the `prod` branch at **astralhive.om**.

## Development

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Bun also works. Dev and build run `brand:sync` automatically; the production build type-checks before generating `dist/`. The live development preview normally runs on port 5173.

## Design and structure

The December 1, 2026 illustration-led design uses Montserrat, white content surfaces, navy text, and a continuous purple sky behind a transparent Omani fort landscape. Original brand resources stay in `/brand`; the supplied December 1 exports supersede earlier board-derived exports where they differ. Use approved wordmarks intact, without an added monogram or substituted typography.

- `src/styles/tokens.css`: semantic color, typography, spacing, timing, and container tokens, based on `brand/tokens/astral-hive.css`.
- `src/index.css`: local Montserrat font, resets, shared controls, and accessibility primitives.
- `src/styles/layout.css`: containers and responsive navigation.
- `src/styles/sections.css`: landscape hero, SaaS summaries, FOSS slideshow, services, studio/contact, and footer.
- `src/data.ts`: product records, services, and destinations. FOSS records require screenshot metadata. PixelCraft is first and includes its Android Google Play action.
- `src/components/FossShowcase.tsx`: screenshot selection and playback behavior.

Responsive boundaries are 40rem, 60rem, and 75rem. `Nav.tsx` uses the same 60rem desktop boundary. The local variable font and its SIL Open Font License are in `public/fonts/`.

The hero uses one CSS sky over its full width, with the landscape shown at its natural proportions. `src/assets/oman-landscape.webp` is a preview-approved adaptation of the user's business-card artwork, made with the built-in image editing tool on December 1, 2026: remove the sky and embedded logo, preserve the fort/flag/angular mountain identity, and extend the low terrain to the left. The landscape is transparent; do not flatten a separate sky into it or crop the fort. The previous decorative page mask and parallax are removed.

## FOSS slideshow

PixelCraft, LibraPix, TermCraft, MovieMaker.rs, NeoBrix, and streamdock-n3 each have their own real repository screenshot. Program icons identify the selectors. NeoBrix uses Lucide Blocks and streamdock-n3 uses Lucide LayoutGrid because their repositories have no standalone logo assets.

Automatic playback advances every seven seconds while the slideshow is visible. It pauses while a mouse hovers over it or the browser document is hidden. Keyboard focus and manual selection stop rotation; Play explicitly resumes it. Reduced motion disables automatic startup and stops playback when the preference changes. Manual selectors and previous/next controls always work. Screenshots use `object-fit: contain`; Open screenshot opens the uncropped local image at its full available size. Mobile uses compact icon selectors and controls directly below the image.

All screenshot assets are local WebP files, bounded to 1440px without enlargement. Sources imported December 1, 2026, with NeoBrix added December 6, 2026:

| Project | Repository source |
| --- | --- |
| PixelCraft | [Desktop and Android composition](https://github.com/asad-albadi/PixelCraft/blob/main/shots/pixelcraft-devices-light.png) |
| LibraPix | [Media library screenshot](https://github.com/asad-albadi/LibraPix/blob/master/assets/screenshots/librapix-centralized-ui-1080p.png) |
| TermCraft | [Light session workspace](https://github.com/asad-albadi/TermCraft/blob/main/shots/full-hd/workspace-light.png) |
| MovieMaker.rs | [Storyboard editor](https://github.com/asad-albadi/MovieMaker.rs/blob/main/docs/images/editor.webp) |
| NeoBrix | [Dawn desktop and system control center](https://github.com/asad-albadi/NeoBrix/blob/main/docs/screenshots/control-system-dawn.png) |
| streamdock-n3 | [GTK key configuration](https://github.com/asad-albadi/streamdock-n3/blob/master/docs/screenshot-keys.png) |

Icons come from LibraPix's `assets/logo/index/icon-256.png` on `master`, PixelCraft's `assets/pixelcraft-logo.png`, TermCraft's `assets/termcraft-logo.png`, and MovieMaker.rs's `assets/branding/app-icon.png` on `main`. Refresh descriptions and artwork against the respective repository README.

## Brand assets and metadata

`scripts/sync-brand.mjs` copies favicon/social exports from `/brand` to `public/` and regenerates legacy WebP pattern exports in ignored `public/brand/`. The current page does not render those patterns. Run `npm run brand:sync` independently to refresh them. Source brand resources are untouched.

`index.html` owns SEO and structured data. Preserve the custom domain there and in `public/CNAME`, `public/robots.txt`, and `public/sitemap.xml`. The contact path opens Linktree; there is no form backend.

## Verification

```bash
npm test
npx playwright install chromium  # first-time browser setup
npm run test:e2e
npm run build
TEST_PREVIEW=1 npm run test:e2e   # verify production output after build
```

Browser checks cover product destinations, PixelCraft Android installation, all six screenshots and program icons, selection synchronization, wrap-around, playback/pause, keyboard focus, reduced-motion preference changes, touch playback and visible results, mobile navigation, skip links, missing assets, console errors, and automated WCAG A/AA checks. Layouts are checked at 320, 390, 768, 1024, 1440, and 1920px, plus 200% text reflow. Automated checks supplement visual and keyboard review.

## Deployment

```bash
./deploy.sh "your commit message"
```

This script requires Bun, builds the site, and publishes `dist/` through a Git worktree to `prod`, preserving `CNAME`. Development and verification do not deploy the site.

## LifeBinder identity

Refreshed December 6, 2026 from [LifeBinder's official symbol](https://stag.lifebinder.me/brand/lifebinder-symbol.svg). The local `src/assets/lifebinder-logo.svg` is an unchanged copy of the supplied native vector artwork: sage binder cover, dark spine, pastel tabs, and LB monogram. The SaaS entry reflects the shared-workspace positioning and paper-inspired interface described in [LifeBinder Retro](https://stag.lifebinder.me/updates/lifebinder-retro-brings-your-week-into-focus). Its destination remains `https://stag.lifebinder.me/`.
