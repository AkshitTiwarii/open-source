[![npm](https://img.shields.io/npm/v/@akshittiwari/doodlekit?style=flat-square)](https://www.npmjs.com/package/@akshittiwari/doodlekit) [![Weekly downloads](https://img.shields.io/npm/dw/@akshittiwari/doodlekit?style=flat-square)](https://www.npmjs.com/package/@akshittiwari/doodlekit) [![Bundle size](https://img.shields.io/bundlephobia/minzip/@akshittiwari/doodlekit?style=flat-square)](https://bundlephobia.com/package/@akshittiwari/doodlekit) [![Direct dependencies](https://img.shields.io/badge/dependencies-0-238636?style=flat-square)](https://www.npmjs.com/package/@akshittiwari/doodlekit?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/doodlekit?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/stargazers)

# @akshittiwari/doodlekit

Render hand-drawn stickers as animated SVG strings.

**[Try the Doodlekit playground](https://doodlekit.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install @akshittiwari/doodlekit
```

```js
import { render } from '@akshittiwari/doodlekit';
import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';
console.log(render(rocket, { pen: 'ink', draw: true }));
```

Hand-drawn SVG stickers. Every sticker is a few hand-placed points; the renderer turns them
into **crayon**, **ink**, **marker** or **pencil**, with a white die-cut edge, a draw-on
animation, a hand-drawn line boil and a gentle idle loop. No DOM needed: it is pure string
work, so it runs in the browser, on the server and at build time. Stickers also export to
**Lottie**.

Art is [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (use it anywhere, no credit
needed). Code is MIT.

```bash
npm i @akshittiwari/doodlekit
```

## Quick start

```js
import { render } from '@akshittiwari/doodlekit';
import { rocket } from '@akshittiwari/doodlekit/stickers/rocket'; // one sticker, a few KB

document.querySelector('#hero').innerHTML = render(rocket, {
  pen: 'ink',
  draw: true,          // draw it on
  idle: 'float',       // then float gently
  colors: { primary: '#4F7CFF' },
  size: 160,
});
```

Just want files? Every sticker ships as a static, die-cut SVG in each pen:

```
@akshittiwari/doodlekit/svg/crayon/rocket.svg
@akshittiwari/doodlekit/svg/ink/rocket.svg
@akshittiwari/doodlekit/svg/marker/rocket.svg
@akshittiwari/doodlekit/svg/pencil/rocket.svg
```

```js
import rocketUrl from '@akshittiwari/doodlekit/svg/ink/rocket.svg'; // with a bundler that handles assets
```

## Framework wrappers

| Package | Use |
| --- | --- |
| [`doodlekit-react`](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/react) | `<Sticker sticker={rocket} pen="ink" draw idle="float" />` |
| [`doodlekit-vue`](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/vue) | `<Sticker :sticker="rocket" pen="ink" draw idle="float" />` |
| [`doodlekit-svelte`](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/svelte) | `<Sticker sticker={rocket} pen="ink" draw idle="float" />` |
| [`doodlekit-element`](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/element) | `<doodlekit-sticker sticker="rocket" pen="ink" draw idle="float">` |
| [`doodlekit-cli`](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/cli) | `npx doodlekit-cli add rocket heart --pen ink --out ./stickers` |
| [`doodlekit-peel`](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/peel) | peel-on-hover and a physics sticker drop |

## Stickers

```js
import { rocket, partyPopper } from '@akshittiwari/doodlekit/stickers';  // named, tree-shakes
import { heart } from '@akshittiwari/doodlekit/stickers/heart';          // one module per sticker
import { stickers, categories } from '@akshittiwari/doodlekit/stickers'; // everything (a few hundred KB)
import manifest from '@akshittiwari/doodlekit/manifest.json' with { type: 'json' }; // ids, names, tags, no drawings
```

Export names are the ids in camelCase (`party-popper` → `partyPopper`, `sign-404` → `sign404`);
the manifest lists both. A sticker is plain data:

```js
{ id: 'rocket', name: 'Rocket', category: 'objects', tags: ['launch', ...], idle: 'float', els: [...] }
```

## render(sticker, options) → string

| Option | Default | |
| --- | --- | --- |
| `pen` | `'crayon'` | `'crayon'`, `'ink'`, `'marker'` or `'pencil'` |
| `draw` | `false` | draw the sticker on when it appears |
| `duration` | `1.8` | seconds the draw-on takes |
| `boil` | `false` | hand-drawn line boil (three redrawn frames) |
| `idle` | `null` | `'sway'`, `'float'`, `'bounce'`, `'pulse'` or `'tilt'` (each sticker has a suggested `idle`) |
| `colors` | `{}` | override colour slots, e.g. `{ primary: '#4F7CFF' }` |
| `vars` | `false` | use CSS variables (`--k-primary`, ...) so page CSS can recolour it |
| `cut` | `true` | white die-cut sticker edge |
| `shadow` | `true` | soft shadow under the die-cut edge |
| `seed` | `3` | change for a differently wobbled drawing |
| `size` | | width and height attribute (the SVG scales to its box without it) |
| `id` | auto | unique prefix for ids inside the SVG; pass one for stable server rendering |
| `css` | `true` | include the animation CSS in the SVG |
| `title` | sticker name | accessible name |

Animations respect `prefers-reduced-motion`. To replay a draw-on, render again with a new `id`.

Colour slots: `ink`, `primary`, `secondary`, `accent`, `cream`, `brown`, `ginger`, `blush`,
`steam`, `slate`, `grass`, `mint`, `violet`, `paper` (see `PALETTE`). Most stickers use
`primary`, `secondary` and `accent` for their main shapes.

```js
render(heart, { vars: true });
// then in CSS:  .love { --k-primary: hotpink; }
```

## Lottie

```js
import { toLottie } from '@akshittiwari/doodlekit/lottie'; // or from '@akshittiwari/doodlekit'
const json = JSON.stringify(toLottie(rocket, { idle: 'float', colors: { primary: '#4F7CFF' } }));
```

`toLottie(sticker, { colors, draw = true, duration = 1.8, idle, loop = 1 })` returns a
bodymovin 5.7 JSON object: 30 fps, 232 × 232 (the same frame as the SVG's viewBox). It is a
flat ink version: fills in the palette colours, round-capped strokes, built from exactly the
same bezier curves as the SVG. Strokes draw on with Trim Paths and fills fade in, on the same
staggered timing as the SVG. `idle` adds `loop` cycles of the idle motion after the draw-on;
markers `draw` and `idle` let a player play the draw-on once and then loop the idle segment
(`lottie-web`: `anim.playSegments([idleMarker.tm, idleMarker.tm + idleMarker.dr], true)`).
`colors` takes hex or `rgb()` values. The die-cut edge, pen textures and boil are SVG-only.

## Also exported

- `PENS`, `IDLES`, `PALETTE`, `STYLE` (the animation CSS, if you render with `css: false`)
- `segments(pts, closed)`, `toPath(pts, closed)`, `rng(seed)`
- drawing kit for your own stickers: `ell`, `arc`, `rotate`, `mirror`, `move`, `scale`,
  `rrect`, `rect`, `sparkle`, `shape`, `blob`, `line`, `loop` (see the repo's `art/README.md`)
- `stickerTable(input)` and `findSticker(table, id)`: the id lookup the framework wrappers use

## Licence

Code: MIT. Sticker art (everything under `@akshittiwari/doodlekit/stickers`, `@akshittiwari/doodlekit/svg` and `manifest.json`): CC0 1.0.

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/doodlekit) or follow [@akshittiwarii](https://x.com/akshittiwarii).
