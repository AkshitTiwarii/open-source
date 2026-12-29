[![npm](https://img.shields.io/npm/v/doodlekit-svelte?style=flat-square)](https://www.npmjs.com/package/doodlekit-svelte) [![Weekly downloads](https://img.shields.io/npm/dw/doodlekit-svelte?style=flat-square)](https://www.npmjs.com/package/doodlekit-svelte) [![Bundle size](https://img.shields.io/bundlephobia/minzip/doodlekit-svelte?style=flat-square)](https://bundlephobia.com/package/doodlekit-svelte) [![Direct dependencies](https://img.shields.io/badge/dependencies-1-238636?style=flat-square)](https://www.npmjs.com/package/doodlekit-svelte?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/doodlekit?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/stargazers)

# doodlekit-svelte

Animate hand-drawn stickers in Svelte 4 and 5.

**[Try the Doodlekit playground](https://doodlekit.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install doodlekit-svelte @akshittiwari/doodlekit
```

```svelte
<script>
  import { Sticker } from 'doodlekit-svelte';
  import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';
</script>

<Sticker sticker={rocket} pen="ink" draw />
```

Svelte component for [Doodlekit](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/core) hand-drawn SVG stickers. Works with Svelte 4 and Svelte 5.

```bash
npm i @akshittiwari/doodlekit doodlekit-svelte
```

```svelte
<script>
  import { Sticker } from 'doodlekit-svelte';
  import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';
  let s;
</script>

<Sticker bind:this={s} sticker={rocket} pen="ink" draw boil idle="float" colors={{ primary: '#4F7CFF' }} size={120} replayOnHover />
<button on:click={() => s.replay()}>Again</button>
```

Props: every `render()` option (`pen`, `draw`, `duration`, `boil`, `idle`, `colors`, `vars`, `cut`,
`shadow`, `seed`, `size`, `title`, `css`, `id`) plus `replayOnHover`, `class` and `style`.

**By name:** call `setStickers({ rocket, heart })` in a parent component's `<script>`, then
`<Sticker name="rocket" />` anywhere below it.

For server-rendered pages pass an `id` so the ids inside the SVG are the same on server and client.

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/doodlekit) or follow [@akshittiwarii](https://x.com/akshittiwarii).
