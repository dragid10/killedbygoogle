# Agent instructions

## Repository shape

- This is one root package; `pnpm-workspace.yaml` only holds pnpm settings. Use the root `pnpm-lock.yaml`; there are no package-local install or test commands.
- The app is a Next.js App Router site. `app/page.tsx` is the main page and `app/api/graveyard/route.ts` serves the data API. `lib/items.ts` reads and checks the Markdown files in `items/`; `lib/graveyard.ts` renders and sorts them for both.
- The site has a single page. Each item shows its summary there and its name links to the source; there are no per-item pages.
- This is a fork of `codyogden/killedbygoogle` (`upstream`). Keep edits to shared files small so upstream merges stay easy, and delete `graveyard.json` again when it conflicts, because upstream's list is Google products and this repo uses `items/` instead. The original ad slot (`components/Carbon.tsx`) and press logos (`components/PressCoverage.tsx`) were removed on purpose; keep them deleted when merging.
- Site icons and the share image are in `public/`; nothing loads from killedbygoogle.com.
- Items are read when the site is built, so a change needs a new build (`pnpm dev` picks it up on refresh). `/graveyard.json` redirects to `/api/graveyard`; there is no database, migration, code-generation, or required secret setup.

## Commands

- Install with `pnpm install`. CI uses Node `lts/*` and installs `pnpm@9`; despite older README/Contributing examples, use pnpm rather than Yarn.
- Run the development server with `pnpm dev` (`next dev --turbopack`). For production, run `pnpm build` then `pnpm start`.
- The test script is intentionally narrow: `pnpm test` runs `graveyard.test.ts` only. A focused assertion can use Jest, e.g. `pnpm exec jest graveyard.test.ts -t "items/"`.
- `pnpm lint` is available. There is no typecheck script; use `pnpm exec tsc --noEmit` when TypeScript verification is needed.
- PR CI only runs `pnpm install` followed by `pnpm run test`, and only for changes to `items/`, `public/items/`, `lib/`, `graveyard.test.ts`, or `package.json`; it does not verify build, lint, or typecheck.

## Data contributions

- Each item is one Markdown file in `items/`; the file name is its slug. README.md has the format. Pictures go in `public/items/`.
- `name`, `link` and a description are required. `introduced`, `killed`, `type` and `image` are optional. `type: person` uses `born` and `died`, and the page then says “Born” and “Died”. In code these dates are `dateOpen` and `dateClose`.
- Dates are `yyyy`, `yyyy-mm` or `yyyy-mm-dd`, with the end after the start. Use only the precision the source gives. Partial dates count as the start of that year or month for sorting; items without an end date come last.
- Descriptions are one to three short sentences beginning with the item's name. They say why it is on the list, paraphrasing Maddy's own reasons where she has given them; don't invent feelings or reasons for her. Don't use dates relative to now, such as “last year” or “2 years ago”. Prefer a source discussing the discontinuation over the brand's own product or marketing pages.
- `pnpm kill` writes a new item file from prompts. After any edit, run `pnpm test`; it names the file and the problem.

## Toolchain notes

- `.nvmrc` pins Node `v24.20.0`, the current LTS selected for this repo; CI uses Node `lts/*`, so keep them aligned when bumping Node.
- `preview` uses legacy `next export` and an undeclared `http-server`; prefer the documented `pnpm build`/`pnpm start` flow unless fixing preview itself.
