[![npm](https://img.shields.io/npm/v/doodlekit-element?style=flat-square)](https://www.npmjs.com/package/doodlekit-element) [![Weekly downloads](https://img.shields.io/npm/dw/doodlekit-element?style=flat-square)](https://www.npmjs.com/package/doodlekit-element) [![Bundle size](https://img.shields.io/bundlephobia/minzip/doodlekit-element?style=flat-square)](https://bundlephobia.com/package/doodlekit-element) [![Direct dependencies](https://img.shields.io/badge/dependencies-1-238636?style=flat-square)](https://www.npmjs.com/package/doodlekit-element?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/doodlekit?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/stargazers)

# doodlekit-element

Register a custom element for animated SVG stickers.

**[Try the Doodlekit playground](https://doodlekit.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install doodlekit-element @akshittiwari/doodlekit
```

```js
import { defineDoodlekit } from 'doodlekit-element';
import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';
defineDoodlekit({ rocket });
document.body.insertAdjacentHTML('beforeend', '<doodlekit-sticker sticker="rocket" draw></doodlekit-sticker>');
```

`<doodlekit-sticker>`: a framework-free custom element for [Doodlekit](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/core) hand-drawn SVG stickers.

```bash
npm i @akshittiwari/doodlekit doodlekit-element
```

```js
import { defineDoodlekit } from 'doodlekit-element';
import { rocket, heart } from '@akshittiwari/doodlekit/stickers';
defineDoodlekit({ rocket, heart });       // only the stickers you register are bundled
```

```html
<doodlekit-sticker sticker="rocket" pen="ink" draw boil idle="float" primary="#4F7CFF" size="120"></doodlekit-sticker>
<doodlekit-sticker sticker="heart" draw="view"></doodlekit-sticker>   <!-- draws on each time it scrolls into view -->
```

Attributes: `sticker`, `pen`, `draw` (boolean, or `view`), `duration`, `boil`, `idle`, `seed`,
`size`, `title`, `cut="false"`, `shadow="false"`, `vars="false"`, `css="false"`, any colour slot
(`primary="#4F7CFF"`, `accent=...`) or `colors="primary=#4F7CFF accent=#FFC93C"`. Changing an
attribute re-renders.

It renders into light DOM with CSS variables on by default, so page CSS recolours it:

```css
.brand doodlekit-sticker { --k-primary: #4F7CFF; }
```

Methods: `el.replay()`. Property: `el.sticker = someStickerObject` to show a sticker without registering it.
Without a `size`, a sticker is 120 px wide; set `width` in CSS to change it.

`parseAttributes()` and `renderOptions()` are exported for testing and custom wrappers.

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/doodlekit) or follow [@akshittiwarii](https://x.com/akshittiwarii).
