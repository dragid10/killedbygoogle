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

Add a Markdown file to `items/`. On GitHub, open that folder and choose **Add file → Create new file**.

```md
---
name: Yogos
link: https://sporked.com/article/why-were-yogos-discontinued/
introduced: 2005
killed: 2010
type: food
image: yogos.webp
---

Yogos were yogurt-covered fruit snacks that Kellogg’s discontinued. As Maddy puts it, everyone loved these.
```

- `name` and `link` are required. The link should be a source, ideally one that mentions the discontinuation.
- Dates can be `2024`, `2024-04` or `2024-04-30`. Use only as much as the source gives, and leave the line out if you don't know.
- `type` is any category, such as `food` or `beauty`. For a person, use `type: person` with `born` and `died` instead of `introduced` and `killed`.
- `image` is the name of a picture in `public/items/`. Around 330 pixels on the longest side is enough. Without one, the item shows a headstone. If the picture's license asks for credit, add it to `components/Footer/index.tsx`.
- If a value contains a colon followed by a space, put it in quotes: `name: "Halo Top: Red Velvet"`.
- The description goes under the second `---`. Say why it's on the list, from Maddy's side where she has given a reason. Links, **bold** and lists work. Avoid dates like "last year", which go out of date.

`pnpm kill` asks for the same things and writes the file for you. `pnpm test` checks every file and names the one with a problem.

## Get updates from Killed by Google

```sh
git remote add upstream https://github.com/codyogden/killedbygoogle.git  # first time only
git fetch upstream
git merge upstream/main
```

Killed by Google keeps its list in `graveyard.json`, which this repo doesn't have. If git reports a conflict on it, run `git rm graveyard.json`.
