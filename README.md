<div align="center">
  <img src="public/tombstone.svg" alt="tombstone" height="80" width="80">
  <h1>Killed by Maddy</h1>
  <p>A graveyard for the foods, products and stores Maddy loved and lost.</p>
</div>

Based on [Killed by Google](https://github.com/codyogden/killedbygoogle) by Cody Ogden, used under the [MIT license](LICENSE).

## Run it

```sh
pnpm install
pnpm dev
```

## Add an item

Run `pnpm kill` and answer the prompts, then run `pnpm test`. Entries live in `graveyard.json`:

- `name`
- `description`: one to three short sentences that start with the item's name and say why it is on the list, from Maddy's side where she has given a reason
- `link`: a source, ideally one that mentions the discontinuation
- `dateOpen` (optional): when it was introduced
- `dateClose` (optional): when it was killed
- `type` (optional): any category label, such as `food` or `beauty`. `person` shows “Born” and “Died” instead of “Introduced” and “Killed”

Dates can be `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Use only as much as the source gives.

## Get updates from Killed by Google

```sh
git remote add upstream https://github.com/codyogden/killedbygoogle.git  # first time only
git fetch upstream
git merge upstream/main
```

If `graveyard.json` conflicts, keep this repo's version: `git checkout --ours graveyard.json`.
