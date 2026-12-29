[![npm](https://img.shields.io/npm/v/doodlekit-peel?style=flat-square)](https://www.npmjs.com/package/doodlekit-peel) [![Weekly downloads](https://img.shields.io/npm/dw/doodlekit-peel?style=flat-square)](https://www.npmjs.com/package/doodlekit-peel) [![Bundle size](https://img.shields.io/bundlephobia/minzip/doodlekit-peel?style=flat-square)](https://bundlephobia.com/package/doodlekit-peel) [![Direct dependencies](https://img.shields.io/badge/direct%20dependencies-0-238636?style=flat-square)](https://www.npmjs.com/package/doodlekit-peel?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/doodlekit?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/stargazers)

# doodlekit-peel

Make a sticker curl on hover or keyboard focus.

**[Try the Doodlekit playground](https://doodlekit.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install doodlekit-peel matter-js
```

```js
import { peelable } from 'doodlekit-peel';
const badge = document.body.appendChild(document.createElement('button'));
badge.textContent = 'Peel me';
const dispose = peelable(badge, { corner: 'br' });
```

Peel-and-stick interactions for [Doodlekit](https://doodlekit.akshittiwari.cv) stickers, framework-agnostic:

- **`peelable(el)`**: on hover the sticker lifts and a corner curls up, showing its
  white paper back. Keyboard focus gives a small lift.
- **`drop(container)`**: drop stickers into a box. They tumble in, pile up, can be
  grabbed and thrown, and stick once they come to rest.

Both inject their CSS once, respect `prefers-reduced-motion`, and clean up after
themselves. `drop()` loads [matter-js](https://brm.io/matter-js/) lazily with a dynamic
`import('matter-js')`, so pages that only peel never download it.

```bash
npm i doodlekit-peel matter-js
```

For the SVG examples below, also run `npm install @akshittiwari/doodlekit`.

## peelable(el, opts) → cleanup

```js
import { rocket as sticker } from '@akshittiwari/doodlekit/stickers/rocket';
import { render } from '@akshittiwari/doodlekit'; // Doodlekit's renderer
import { peelable } from 'doodlekit-peel';

const el = document.querySelector('.sticker');   // any element holding a sticker
el.innerHTML = render(sticker, { pen: 'crayon' });

const off = peelable(el, { corner: 'br' });
// later, e.g. when the component unmounts:
off();
```

| option      | default     | what it does |
|-------------|-------------|--------------|
| `corner`    | `'br'`      | corner that curls: `br`, `bl`, `tr`, `tl` (or `bottom-right` …) |
| `lift`      | `6`         | px the sticker rises on hover (focus lifts half as much) |
| `curl`      | `0.26`      | deepest curl, as a fraction of the sticker's smaller side |
| `follow`    | `true`      | curl deeper as the pointer nears the corner, and lean towards it |
| `shadow`    | `true`      | soft drop shadow under the lifted sticker |
| `paper`     | `'#ffffff'` | colour of the paper back |
| `focusable` | `false`     | add `tabindex="0"` (and `role="img"` with the sticker's label) if the element is not focusable |

How it works: the element gets the individual `translate`/`scale` properties (so your
own `transform` still applies) and a drop shadow; its children get a `clip-path` that
cuts off the peeled corner; an overlay shows that part mirrored across the fold, as a
paper gradient masked to the sticker's silhouette. The fold sits at the drawing's real
edge, sampled from the SVG, so die-cut stickers peel where the paper is. Passing an
`<svg>` directly works too; it is wrapped in a `<span>` that cleanup removes.

Touch: pressing a sticker peels it while the finger is down. Reduced motion: no curl,
only a gentle lift.

## drop(container, opts) → controller

```js
import { rocket as sticker } from '@akshittiwari/doodlekit/stickers/rocket';
import { render } from '@akshittiwari/doodlekit';
import { drop } from 'doodlekit-peel';

const box = drop(document.querySelector('#zone'), { size: 120, maxStickers: 20 });

button.onclick = () => box.add(render(sticker));          // an SVG string …
box.add(myElement, { x: 200, angle: -10 });                // … or an element
box.stickAll();   // press every sticker down where it is
box.clear();      // remove them all
box.destroy();    // stop, remove everything, disconnect observers
await box.ready;  // resolves once matter-js has loaded (add() works before that)
```

The container needs a size (it is the box: floor and walls sit at its padding edges and
follow it when it resizes). It gets `position: relative; overflow: hidden` unless your
CSS sets otherwise.

| option        | default | what it does |
|---------------|---------|--------------|
| `gravity`     | `1`     | downward gravity |
| `restitution` | `0.3`   | bounciness, 0 to 1 |
| `maxStickers` | `30`    | past this many the oldest one fades out |
| `size`        | `120`   | sticker width and height in px |
| `autoStick`   | `true`  | stick stickers once they come to rest |
| `matter`      | —       | the matter-js namespace, or a function returning it (or a promise); default `import('matter-js')` |

`add(el | svgString, { x, y, angle, size, shape })` returns the positioned wrapper
element. `x` is the centre in px from the container's left (random if left out), `y`
the start centre (default: just above the top edge), `angle` the start tilt in
**degrees** (default: a slight random tilt), `shape` `'box'` (rounded, the default) or
`'circle'`. Strings must be trusted markup such as `render()` output; scripts and event
attributes are stripped anyway.

Interaction: grab and throw with mouse, pen or touch; double-click or double-tap a
sticker to stick it; grab a stuck sticker to peel it off again. Each stick fires a
bubbling `doodlekit:stick` event on the sticker's wrapper.

Reduced motion: each sticker is placed at its resting spot at once (the simulation
runs to rest synchronously) and stuck, without animation. Stickers can still be dragged;
on release they are placed at rest again.

Without a bundler, map `matter-js` with an import map:

```html
<script type="importmap">
{ "imports": { "matter-js": "https://cdn.jsdelivr.net/npm/matter-js@0.20.0/+esm" } }
</script>
```

If matter-js cannot be loaded, stickers are laid along the bottom without physics and
an error is logged.

### Headless physics

The world setup is exported on its own, with no DOM, as `doodlekit-peel/world`
(`createWorld`, `stickerBox`, `spawn`, `STEP`). The tests use it:

```bash
node packages/peel/test/physics.test.mjs
```

## Demo

Serve the repo root over HTTP (modules do not load from `file://`) and open
`/packages/peel/demo.html`:

```bash
python3 -m http.server   # from the repo root, then http://localhost:8000/packages/peel/demo.html
```

MIT

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/doodlekit) or follow [@akshittiwarii](https://x.com/akshittiwarii).
