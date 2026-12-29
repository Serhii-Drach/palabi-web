# palabi-web

Marketing site and legal pages of Palabi (`https://palabi.app`). Static Astro 5, four languages
(uk, en, es, it; Italian since 2026-12-28). The app is `../palabi-app-starter/palabi`, the API is `../palabi-api`.

## Rules

- Do not write comments in code, CSS or templates. Explanations go here.
- Every visible string lives in `src/i18n/index.ts`, in all four languages. `npm run typecheck`
  (`tsc --noEmit`) fails when a language lacks a key of `Copy`; the Astro build does not check
  types. No literals in `.astro` files.
- Colours, radii and fonts are the app's tokens (`PalabiColors`, `lib/app/CLAUDE.md`, "Theme"):
  CSS variables in `src/styles/global.css`, light and dark through `prefers-color-scheme`. Do not
  invent new colours. Fonts are Inter and Manrope from `@fontsource`, Latin and Cyrillic subsets.
- Client JavaScript only for progressive enhancement, all in `src/scripts/site.ts` (one script
  from `Base.astro`) plus the language redirect on `/`. Every block must work and read fully
  without it: `<html>` gets the `js` class from an inline script in `Base.astro`, and styles that
  hide or move things before an animation sit under `.js`.
- Motion respects `prefers-reduced-motion`: `site.ts` skips autoplay, tilt and reveals, and
  `motion.css` ends with a reduced-motion block. A new animation needs an entry there.
- Node 20 works for `npm run build`. `@astrojs/check` does not run on Node 20.11, so there is no
  `check` script.
- Do not run `git commit` or `git push`; the user commits. Give a ready commit message instead.

## Layout

- `src/pages/[lang]/` holds the pages of every language: `index`, `support`, `delete-data` and
  `[doc]` (`privacy`, `terms`). `src/pages/index.astro` redirects `/` by the browser language
  (the list comes from `langs`), `404.astro` is English.
- A new language goes into `langs` and `copy` (`src/i18n/index.ts`), both locale lists of
  `astro.config.mjs` (Astro's `i18n` and the sitemap's alternates) and `languages` in
  `scripts/sync-legal.mjs`. Italian missed the config and the redirect at first (2026-12-28).
- Routes are `/{lang}/` and `/{lang}/{page}/`; `path()` in `src/i18n/index.ts` builds them, and
  `Base.astro` writes canonical and `hreflang` from the same helper.
- `src/site.ts` is the only place for facts that change: `contactEmail` (empty means the support
  and delete-data pages say the address will appear soon) and the store links (empty means a
  disabled "Coming soon" button).
- Page blocks (components): `Phone` (frame around real screenshots; `carousel` rotates them),
  `Showcase` ("How it works": steps drive the phone, autoplay by CSS animation on the step bar,
  paused on hover), `Flashcards` (the "Try a card" demo, cards come from `tryIt.cards` as JSON in
  a data attribute), `Gallery` (scroll-snap strip of phones), `Icon` (inline SVG), `StoreButtons`.
- Hooks for `site.ts` are data attributes: `data-reveal` (fade-up on scroll, `--i` staggers),
  `data-carousel`, `data-showcase`, `data-flash`, `data-gallery`, `data-tilt`. Rename one in the
  markup and the script together.

## Screenshots

- `src/assets/screens/{uk,en,es}/{home,quiz,answer,capture,word,vocabulary,progress}.png`, 780 ×
  1688. They are rendered from the real app by a test in the app repository (command and limits:
  `../palabi-app-starter/palabi/tool/CLAUDE.md`), never drawn by hand and never edited here.
- `src/screens.ts` finds them with `import.meta.glob`; a missing file fails the build. Astro
  converts them to WebP in three widths (`Phone.astro`), so commit the PNGs, not the output.
- After a visible change in the app, regenerate all four languages, look at every image, and
  rebuild. The English set shows Spanish learning (no shipped Spanish-for-English deck yet), the
  Ukrainian set English for Ukrainians, the Spanish set English for Spanish speakers.

## Legal pages

The texts are written in the app repository, `docs/legal/` (English master, Ukrainian, Spanish);
`docs/legal/CLAUDE.md` holds the facts filled in and the open points. Published 2026-12-07 in all
three languages, without a lawyer's review; Italian added on 2026-12-28 (`sync-legal` knows it,
the new files were set to `draft: false` by hand, as the script starts new ones as drafts).

- `npm run sync-legal` copies them into `src/content/legal/{lang}/{privacy,terms}.md`: it drops
  the first heading and the blockquote below it, writes `title` and `draft` into the frontmatter
  and keeps a `draft` value that was already set. A language without a source gets an empty stub.
  `PALABI_LEGAL_DIR` overrides the source folder.
- `draft: false` (all six files now) renders the text. `draft: true` makes the page show "this
  document is being finalised" with `noindex`; use it when a text gets a new `[[…]]` placeholder
  or is withdrawn for edits.
- After changing a text in the app repository: sync, check the diff of these files, rebuild.
- Edit the texts there, never here; the copies are overwritten by the sync. `contactEmail` in
  `src/site.ts` must stay equal to the address in the texts.

## Deploy (Cloudflare Pages)

`palabi.app` is already on Cloudflare (DNS), `api.palabi.app` stays "DNS only" and points to the
VPS. Do not change that record.

1. Put the repository on GitHub (private is fine) and push.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repository.
3. Build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION=20`.
4. After the first build: the project's Custom domains → add `palabi.app` and `www.palabi.app`
   (Cloudflare creates the records). Redirect `www` to the apex with a Redirect Rule.
5. `public/_headers` sets the security headers and the cache for `/_astro/*`.

Store listings need these URLs: privacy policy `/{lang}/privacy/`, support `/{lang}/support/`,
data deletion `/{lang}/delete-data/` (Google Play asks for it), marketing `/`.

## Open items

- Store links in `src/site.ts` once the apps are listed.
- An Open Graph image (1200×630): today the link preview uses the app icon.
- A lawyer's review of the legal texts (`docs/legal/CLAUDE.md`, "Open points").
- Pages per language pair (`/uk/en/`, like reword.app) for search, if wanted.
- `npm audit` reports advisories in Astro 5 and its dependencies (astro, sharp, zod, esbuild);
  the only fix is Astro 7, which needs a newer Node than 20.11. The output is a static folder
  with no server code, so the advisories about the dev server and SSR do not reach production.
  Upgrade Astro together with Node (Cloudflare `NODE_VERSION`) when convenient.
