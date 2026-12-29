[![npm](https://img.shields.io/npm/v/doodlekit-vue?style=flat-square)](https://www.npmjs.com/package/doodlekit-vue) [![Weekly downloads](https://img.shields.io/npm/dw/doodlekit-vue?style=flat-square)](https://www.npmjs.com/package/doodlekit-vue) [![Bundle size](https://img.shields.io/bundlephobia/minzip/doodlekit-vue?style=flat-square)](https://bundlephobia.com/package/doodlekit-vue) [![Direct dependencies](https://img.shields.io/badge/dependencies-1-238636?style=flat-square)](https://www.npmjs.com/package/doodlekit-vue?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/doodlekit?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/stargazers)

# doodlekit-vue

Render an animated Doodlekit sticker in Vue 3.

**[Try the Doodlekit playground](https://doodlekit.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install doodlekit-vue @akshittiwari/doodlekit
```

```vue
<script setup>
import { Sticker } from 'doodlekit-vue';
import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';
</script>

<template><Sticker :sticker="rocket" pen="ink" draw /></template>
```

Vue 3 component for [Doodlekit](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/core) hand-drawn SVG stickers. Plain JS (`defineComponent` + `h`), no SFC build.

```bash
npm i @akshittiwari/doodlekit doodlekit-vue
```

```vue
<script setup>
import { Sticker } from 'doodlekit-vue';
import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';
</script>

<template>
  <Sticker :sticker="rocket" pen="ink" draw boil idle="float" :colors="{ primary: '#4F7CFF' }" :size="120" replay-on-hover />
</template>
```

Props: every `render()` option (`pen`, `draw`, `duration`, `boil`, `idle`, `colors`, `vars`, `cut`,
`shadow`, `seed`, `size`, `title`, `css`, `id`) plus `replayOnHover`. `class` and `style` fall
through to the wrapping `<span class="doodlekit">`. On Vue 3.5+ ids come from `useId()`, so SSR markup matches.

**By name:** `app.use(createDoodlekit({ stickers: { rocket, heart } }))`, or `provideStickers({ rocket })`
in a parent's `setup()`, or wrap with `<DoodlekitProvider :stickers="{ rocket }">`. Then `<Sticker name="rocket" />`.

**Replay:** `<Sticker ref="s" ... />` then `s.value.replay()`, or change `key`.

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/doodlekit) or follow [@akshittiwarii](https://x.com/akshittiwarii).
