# Agent instructions

## Repository shape

- This is one root package; `pnpm-workspace.yaml` only holds pnpm settings. Use the root `pnpm-lock.yaml`; there are no package-local install or test commands.
- The app is a Next.js App Router site. `app/page.tsx` is the main page, `app/api/graveyard/route.ts` serves the data API, and `lib/graveyard.ts` transforms and sorts `graveyard.json` for both.
- The site has a single page. Each item shows its summary there and its name links to the source; there are no per-item pages.
- This is a fork of `codyogden/killedbygoogle` (`upstream`). Keep edits to shared files small so upstream merges stay easy, and keep this repo's `graveyard.json` when it conflicts, because upstream's list is Google products. The original ad slot (`components/Carbon.tsx`) and press logos (`components/PressCoverage.tsx`) were removed on purpose; keep them deleted when merging.
- Site icons and the share image are in `public/`; nothing loads from killedbygoogle.com.
- `graveyard.json` is runtime/build input, not generated output. `/graveyard.json` redirects to `/api/graveyard`; there is no database, migration, code-generation, or required secret setup.

## Commands

- Install with `pnpm install`. CI uses Node `lts/*` and installs `pnpm@9`; despite older README/Contributing examples, use pnpm rather than Yarn.
- Run the development server with `pnpm dev` (`next dev --turbopack`). For production, run `pnpm build` then `pnpm start`.
- The test script is intentionally narrow: `pnpm test` runs `graveyard.test.ts` only. A focused assertion can use Jest, e.g. `pnpm exec jest graveyard.test.ts -t "Dates"`.
- `pnpm lint` is available. There is no typecheck script; use `pnpm exec tsc --noEmit` when TypeScript verification is needed.
- PR CI only runs `pnpm install` followed by `pnpm run test`, and only for changes to `graveyard.json`, `graveyard.test.ts`, or `package.json`; it does not verify build, lint, or typecheck.

## Data contributions

- Add entries to the root `graveyard.json`; it is the source of truth consumed by both the page and API.
- Required product fields are `name`, `description`, and `link`; `dateOpen` (when the item was introduced, shown as “Introduced”) and `dateClose` (shown as “Killed”) are optional, as is `type`. When present, `type` must be a non-empty free-form string such as `app`, `service`, `hardware`, or `food`. `person` switches the labels to “Born” and “Died”.
- When present, dates must be valid `yyyy`, `yyyy-mm` or `yyyy-mm-dd` values, with `dateClose` after `dateOpen` chronologically when both are supplied. Use only the precision the source gives. Partial dates count as the start of that year or month for comparison and sorting; items without `dateClose` sort after items with known closing dates. Product names must be unique after slugification.
- Descriptions are one to three short sentences beginning with the item's name. They say why it is on the list, paraphrasing Maddy's own reasons where she has given them; don't invent feelings or reasons for her. Prefer a source discussing the discontinuation over the brand's own product or marketing pages.
- `pnpm kill` is the interactive writer for the root `graveyard.json` and prompts for an optional free-form category. Any manual edit must be followed by `pnpm test`.

## Toolchain notes

- `.nvmrc` pins Node `v24.20.0`, the current LTS selected for this repo; CI uses Node `lts/*`, so keep them aligned when bumping Node.
- `preview` uses legacy `next export` and an undeclared `http-server`; prefer the documented `pnpm build`/`pnpm start` flow unless fixing preview itself.
