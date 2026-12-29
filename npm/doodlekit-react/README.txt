[![npm](https://img.shields.io/npm/v/doodlekit-react?style=flat-square)](https://www.npmjs.com/package/doodlekit-react) [![Weekly downloads](https://img.shields.io/npm/dw/doodlekit-react?style=flat-square)](https://www.npmjs.com/package/doodlekit-react) [![Bundle size](https://img.shields.io/bundlephobia/minzip/doodlekit-react?style=flat-square)](https://bundlephobia.com/package/doodlekit-react) [![Direct dependencies](https://img.shields.io/badge/dependencies-1-238636?style=flat-square)](https://www.npmjs.com/package/doodlekit-react?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/doodlekit?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/stargazers)

# doodlekit-react

Render an animated Doodlekit sticker in React.

**[Try the Doodlekit playground](https://doodlekit.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install doodlekit-react @akshittiwari/doodlekit
```

```jsx
import { Sticker } from 'doodlekit-react';
import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';

export default function Launch() {
  return <Sticker sticker={rocket} pen="ink" draw />;
}
```

React component for [Doodlekit](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/core) hand-drawn SVG stickers. Plain JS, no build step, types included.

```bash
npm i @akshittiwari/doodlekit doodlekit-react
```

```jsx
import { Sticker } from 'doodlekit-react';
import { rocket } from '@akshittiwari/doodlekit/stickers/rocket';

<Sticker sticker={rocket} pen="ink" draw boil idle="float" colors={{ primary: '#4F7CFF' }} size={120} replayOnHover />
```

Props: every `render()` option (`pen`, `draw`, `duration`, `boil`, `idle`, `colors`, `vars`, `cut`,
`shadow`, `seed`, `size`, `title`, `css`, `id`), plus `replayOnHover`, `className`, `style` and any
other span attribute. The SVG is rendered into a `<span class="doodlekit">`; ids inside it come from
`useId()`, so server and client markup match.

**By name** without importing every sticker: register the ones you use once.

```jsx
import { DoodlekitProvider, Sticker } from 'doodlekit-react';
import { rocket, heart } from '@akshittiwari/doodlekit/stickers';

<DoodlekitProvider stickers={{ rocket, heart }}>
  <Sticker name="heart" pen="marker" />
</DoodlekitProvider>
```

**Replay** the draw-on through a ref, or by changing `key`:

```jsx
const ref = useRef();
<Sticker ref={ref} sticker={rocket} draw />
ref.current.replay();   // ref.current.element is the <span>
```

The module starts with `'use client'`, so it works from React Server Components pages as a client component.

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/doodlekit) or follow [@akshittiwarii](https://x.com/akshittiwarii).
