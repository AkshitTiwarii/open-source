[![npm](https://img.shields.io/npm/v/chartcoal?style=flat-square)](https://www.npmjs.com/package/chartcoal) [![Weekly downloads](https://img.shields.io/npm/dw/chartcoal?style=flat-square)](https://www.npmjs.com/package/chartcoal) [![Bundle size](https://img.shields.io/bundlephobia/minzip/chartcoal?style=flat-square)](https://bundlephobia.com/package/chartcoal) [![Direct dependencies](https://img.shields.io/badge/dependencies-0-238636?style=flat-square)](https://www.npmjs.com/package/chartcoal?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/chartcoal/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/chartcoal?style=flat-square)](https://github.com/AkshitTiwarii/chartcoal/stargazers)

# Chartcoal

Draw a hand-sketched SVG chart from data.

**[Try the live playground](https://chartcoal.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install chartcoal
```

```js
import { chart } from 'chartcoal';
const svg = chart({ type: 'bar', data: { Mon: 3, Tue: 5 } });
console.log(svg);
```

<p align="center">
  <img src="https://raw.githubusercontent.com/AkshitTiwarii/chartcoal/main/.github/assets/banner.svg" alt="Chartcoal. Hand-drawn charts as plain SVG." width="100%">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/chartcoal"><b>npm</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/AkshitTiwarii/chartcoal/issues"><b>Issues</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/sponsors/AkshitTiwarii"><b>Sponsor</b></a>
</p>

Hand-drawn charts as plain SVG. Chartcoal turns your data into charts that look sketched in charcoal, pencil, ink, marker, crayon, chalk or watercolor, and that draw themselves stroke by stroke when they appear on the page.

- **68 chart types**, from bars, lines and pies to Sankey flows, calendars, trees and tally marks.
- **12 pens, 8 fills, 24 palettes, 16 papers and 20 themes**, so a chart can look like a lab notebook, a blackboard or a sticky note.
- **106 ready-made recipes** you can copy and change.
- **No dependencies.** The core is one function that returns an SVG string, so it runs in Node, in the browser, at build time and on the edge.
- **Works with React, Vue, Svelte, a web component, a script tag and the command line.**
- **Accessible by default.** Every chart describes itself to screen readers and respects reduced motion.

```bash
npm install chartcoal
```

## Quick start

```js
import { mount } from 'chartcoal';

mount('#chart', {
  type: 'bar',
  title: 'Cups of coffee this week',
  data: { Mon: 3, Tue: 4, Wed: 2, Thu: 6, Fri: 5 },
  notes: [{ at: 'Thu', text: 'deadline day' }],
});
```

`mount` fits the chart to its element, starts drawing when the chart scrolls into view, redraws on resize and shows a tooltip for the mark under the pointer. It returns a handle with `update()`, `redraw()`, `replay()`, `svg()` and `destroy()`.

If you only need the SVG, call `chart`. It needs no DOM, so it works on a server or in a build script.

```js
import { chart } from 'chartcoal';
import { writeFileSync } from 'node:fs';

writeFileSync('coffee.svg', chart({ type: 'line', data: [3, 4, 2, 6, 5], pen: 'ink' }));
```

## Use it your way

```html
<!-- A script tag. This also registers the <chart-coal> element. -->
<script src="https://unpkg.com/chartcoal"></script>
<chart-coal type="donut" data='{"Rent": 40, "Food": 25, "Fun": 20, "Savings": 15}'></chart-coal>
```

```jsx
// React
import { Chart } from 'chartcoal/react';

<Chart type="area" data={[3, 5, 4, 8, 7]} pen="watercolor" title="Signups" />;
```

```vue
<!-- Vue -->
<script setup>
import { Chart } from 'chartcoal/vue';
</script>

<template>
  <Chart type="radar" :data="{ Speed: 8, Power: 6, Range: 9, Style: 7 }" theme="blueprint" />
</template>
```

```svelte
<!-- Svelte -->
<script>
  import { chartcoal } from 'chartcoal/svelte';
</script>

<div use:chartcoal={{ type: 'tally', data: { Sparrow: 23, Robin: 9 } }} />
```

```bash
# The command line. Data can be JSON, CSV, a file or standard input.
npx chartcoal bar --data '{"Mon": 3, "Tue": 5, "Wed": 4}' --pen crayon -o chart.svg
cat sales.csv | npx chartcoal line --title "Sales" > sales.svg
npx chartcoal --list
```

## Data

Chartcoal reads the shape you already have.

```js
chart({ data: [3, 5, 2] });                                   // plain numbers
chart({ data: { Mon: 3, Tue: 5 } });                          // label to value
chart({ data: [{ label: 'Mon', value: 3 }] });                // objects
chart({ data: [['Mon', 3, 4], ['Tue', 5, 6]], names: ['Tea', 'Coffee'] }); // rows
chart({ data: { Tea: [3, 5], Coffee: [2, 6] }, labels: ['Mon', 'Tue'] });  // series
chart({ data: 'Day,Tea,Coffee\nMon,3,2\nTue,5,6' });          // CSV text
```

Some charts read a shape of their own. A Sankey takes `[from, to, value]` rows, a tree takes nested `{ name, children }`, and a Gantt chart takes `[task, start, end]`. Every type has a working example in `chartcoal/samples`.

## Chart types

| Group | Types |
| --- | --- |
| Compare | `bar` `barh` `stacked` `stackedh` `percent` `lollipop` `dumbbell` `waterfall` `diverging` `butterfly` `bullet` `pareto` `combo` `dotplot` `arrow` `rating` |
| Trend | `line` `curve` `step` `area` `stackedarea` `stream` `band` `slope` `bump` `spark` `sparkbar` `winloss` `candlestick` |
| Share | `pie` `donut` `halfdonut` `rose` `radialbar` `waffle` `treemap` `marimekko` `parliament` `funnel` `pyramid` `thermometer` |
| Spread | `histogram` `boxplot` `scatter` `bubble` `heatmap` `radar` `range` `strip` `errorbar` `ridgeline` |
| Count | `tally` `pictogram` `progress` `gauge` `stat` `calendar` `punchcard` `checklist` |
| Explain | `timeline` `gantt` `venn` `quadrant` `sankey` `tree` `cycle` `steps` `table` |

Names are forgiving: `column`, `doughnut`, `sparkline`, `org chart` and many others resolve to the right type.

## Style

```js
chart({ type: 'bar', data, pen: 'chalk' });                       // chalk picks a blackboard
chart({ type: 'bar', data, pen: 'marker', paper: 'sticky' });
chart({ type: 'bar', data, theme: 'notebook' });                  // a ready-made combination
chart({ type: 'bar', data, palette: 'ocean', fill: 'cross', roughness: 1.6, seed: 7 });
```

| Choice | Values |
| --- | --- |
| `pen` | `charcoal` `pencil` `ink` `ballpoint` `marker` `crayon` `chalk` `watercolor` `fineliner` `brush` `pastel` `colorpencil` |
| `fill` | `hatch` `cross` `lines` `scribble` `dots` `wash` `solid` `none` |
| `paper` | `plain` `white` `grid` `dots` `lined` `index` `kraft` `sticky` `legal` `ledger` `newsprint` `manila` `blackboard` `slate` `midnight` `blueprint` |
| `palette` | `conte` `crayon` `school` `pastel` `highlighter` `ballpoint` `earth` `ocean` `sunset` `chalk` `mono` `berry` `forest` `desert` `candy` `nordic` `retro` `neon` `autumn` `citrus` `jewel` `seaglass` `vintage` `press` |
| `theme` | `studio` `sketchbook` `notebook` `classroom` `blueprint` `whiteboard` `lab` `journal` `nursery` `gallery` `ledger` `legalpad` `newspaper` `midnight` `indexcard` `parcel` `stickynote` `poster` `pastels` `colouring` |

The same `seed` always gives the same drawing, which keeps server and client output identical. Change the seed for a fresh hand.

## Useful options

| Option | What it does |
| --- | --- |
| `title`, `subtitle`, `xLabel`, `yLabel` | Hand-lettered text around the chart. |
| `notes` | Handwritten remarks with an arrow: `[{ at: 'Thu', text: 'deadline day', circle: true }]`. |
| `goal` | A dashed target line: `goal: 40` or `goal: { value: 40, label: 'target' }`. |
| `highlight`, `vary`, `values` | Pick out a bar, colour every bar, or write the values. |
| `prefix`, `suffix`, `format` | Format numbers, for example `prefix: '$'`. |
| `animate`, `speed` | Turn the drawing animation off, or make it faster. |
| `roughness`, `texture` | Make the hand steadier or wobblier, or drop the grain for a smaller file. |
| `colors`, `ink`, `background`, `font` | Bring your own colours and font. |
| `width`, `height` | Set the size. `mount` fits the element when you leave them out. |
| `strict` | Throw on bad data instead of drawing a friendly message. |

TypeScript types ship with the package and document every option.

## Recipes and samples

```js
import { RECIPES, recipe } from 'chartcoal/recipes';
import { sample } from 'chartcoal/samples';

mount('#a', recipe('sprint-burndown'));
mount('#b', sample('sankey'));
```

## Icons on their own

The 40 pictures used by the pictogram charts can also be drawn alone.

```js
import { icon, icons } from 'chartcoal';

icons;                                   // ['person', 'star', 'heart', ...]
icon('star', { size: 48, pen: 'marker' }); // an SVG string
```

## Your own chart type

```js
import { register, chart } from 'chartcoal';

register('signature', (scene, options) => {
  scene.text(options.name, 24, scene.H / 2, { size: 28 });
  scene.line(24, scene.H / 2 + 12, scene.W - 24, scene.H / 2 + 12);
});

chart({ type: 'signature', name: 'Ada' });
```

## Development

```bash
npm test        # runs the test suite with the Node test runner
npm run build   # writes the single-file bundles to dist/
```

## Support

If Chartcoal ends up in your slides, docs or dashboards, you can support the work by [sponsoring me on GitHub](https://github.com/sponsors/AkshitTiwarii). A star on this repository also helps other people find it, and bug reports and ideas are welcome in the [issues](https://github.com/AkshitTiwarii/chartcoal/issues).

## License

MIT. Made by [Akshit Tiwari](https://akshittiwari.cv).

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Doodlekit](https://doodlekit.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/chartcoal) or follow [@akshittiwarii](https://x.com/akshittiwarii).
