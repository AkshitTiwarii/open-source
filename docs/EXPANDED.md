# Expanded project directory

[Back to the open-source guide](../README.md) · [Licenses and limitations](PROJECTS.md) · [Full tour with sound](../assets/tour.mp4)

This directory also includes experiments and products with private repositories. Their public demos, releases and published packages are listed separately from source access. Follow each project’s own terms.

<a id="web"></a>

## Zero-dependency web & motion libraries

**12 libraries** · 11 npm packages with zero direct runtime dependencies and one browser module collection. Framework bindings can require peers. Pocket Worlds runs from local files. Get the [main module](https://raw.githubusercontent.com/AkshitTiwarii/pocket-worlds/10fdaa3413013f4416bca83afc530aec8b6bea41/worlds.mjs) or use the setup above.

| Playground | What it does | Install or download | Code |
|---|---|---|---|
| **[Pocket Worlds](https://pocketworlds.akshittiwari.cv)** | Mount a miniature landscape in a header or footer. | [`worlds.mjs`](https://raw.githubusercontent.com/AkshitTiwarii/pocket-worlds/10fdaa3413013f4416bca83afc530aec8b6bea41/worlds.mjs) | [Source Repo](https://github.com/AkshitTiwarii/pocket-worlds) |
| **[Presence](https://presence.akshittiwari.cv)** | Add shared cursors, reactions and drawing to a page. | [`npm install presence-room`](https://www.npmjs.com/package/presence-room) | [Source Repo](https://github.com/AkshitTiwarii/presence-room) |
| **[Blinkkin](https://blinkkin.akshittiwari.cv)** | Generate a stateful SVG avatar from a seed. | [`npm install blinkkin`](https://www.npmjs.com/package/blinkkin) | [Source Repo](https://github.com/AkshitTiwarii/blinkkin) |
| **[Doodlekit](https://doodlekit.akshittiwari.cv)** | Draw stickers in crayon, ink, marker or pencil. | [`npm install @akshittiwari/doodlekit`](https://www.npmjs.com/package/@akshittiwari/doodlekit) | [npm source](https://www.npmjs.com/package/@akshittiwari/doodlekit?activeTab=code) |
| **[Holofoil](https://holofoil.akshittiwari.cv)** | Tilt a foil finish toward the pointer. | [`npm install holofoil`](https://www.npmjs.com/package/holofoil) | [Source Repo](https://github.com/AkshitTiwarii/holofoil) |
| **[Partenza](https://partenza.akshittiwari.cv)** | Render split-flap boards, flip clocks and LED displays. | [`npm install partenza`](https://www.npmjs.com/package/partenza) | [Source Repo](https://github.com/AkshitTiwarii/partenza) |
| **[Penned](https://penned.akshittiwari.cv)** | Animate an underline, circle or highlight on live text. | [`npm install penned`](https://www.npmjs.com/package/penned) | [Source Repo](https://github.com/AkshitTiwarii/penned) |
| **[Chartcoal](https://chartcoal.akshittiwari.cv)** | Turn data into hand-drawn SVG charts. | [`npm install chartcoal`](https://www.npmjs.com/package/chartcoal) | [Source Repo](https://github.com/AkshitTiwarii/chartcoal) |
| **[Keyart](https://keyart.akshittiwari.cv)** | Generate repeatable cover art from a title. | [`npm install @akshittiwari/keyart`](https://www.npmjs.com/package/@akshittiwari/keyart) | [Source Repo](https://github.com/AkshitTiwarii/keyart) |
| **[Lunetta](https://lunetta.akshittiwari.cv)** | Frame screenshots in SVG phones, laptops and browsers. | [`npm install lunetta`](https://www.npmjs.com/package/lunetta) | [Source Repo](https://github.com/AkshitTiwarii/lunetta) |
| **[Decoupage](https://decoupage.akshittiwari.cv)** | Compose paper notes, tape and stamps as custom elements. | [`npm install decoupage`](https://www.npmjs.com/package/decoupage) | [Source Repo](https://github.com/AkshitTiwarii/decoupage) |
| **[Toran](https://toran.akshittiwari.cv)** | Schedule seasonal decorations or trigger a scene on demand. | [`npm install @akshittiwari/toran`](https://www.npmjs.com/package/@akshittiwari/toran) | [Source Repo](https://github.com/AkshitTiwarii/toran) |

<details>
<summary>Doodlekit · seven optional packages</summary>

| Use | Install |
|---|---|
| React component | [`npm install doodlekit-react`](https://www.npmjs.com/package/doodlekit-react) |
| Vue 3 component | [`npm install doodlekit-vue`](https://www.npmjs.com/package/doodlekit-vue) |
| Svelte component | [`npm install doodlekit-svelte`](https://www.npmjs.com/package/doodlekit-svelte) |
| Custom element | [`npm install doodlekit-element`](https://www.npmjs.com/package/doodlekit-element) |
| Peel and drop interactions | [`npm install doodlekit-peel`](https://www.npmjs.com/package/doodlekit-peel) |
| SVG and Lottie files | [`npm install doodlekit-cli`](https://www.npmjs.com/package/doodlekit-cli) |
| MCP server | [`npm install doodlekit-mcp`](https://www.npmjs.com/package/doodlekit-mcp) |

For Peel physics, run `npm install doodlekit-peel matter-js`. Install only the adapter for your framework. The gallery uses Doodlekit core.
</details>

<a id="agents"></a>

## AI agent safety, orchestration & research

| Project | Engineering focus | Explore |
|---|---|---|
| **[Countersign](https://countersign.cv)** | An action firewall evaluates agent commands against policy, requests approval for risky actions and records decisions. | [Source Repo](https://github.com/AkshitTiwarii/countersign) |
| **[Keel](https://keel.akshittiwari.cv)** | A company framework for coding agents. Plain files hold goals, ranked missions and evidence for each stage. | [Source Repo](https://github.com/AkshitTiwarii/keel) |
| **[Mantle](https://mantle.akshittiwari.me)** | Search 47,000+ skills, MCP connectors and plugins. Check an agent workspace for configuration problems. | [Source Repo](https://github.com/AkshitTiwarii/mantle) |
| **[Kshitij Labs](https://kshitij.akshittiwari.cv)** | Lekha turns GST invoice photos into checked JSON. GST-Invoice-Bench measures field extraction and reconciliation. | [Case study](https://akshittiwari.cv/work/kshitij) |

For Keel’s command list, run [`npx keel-ceo --help`](https://www.npmjs.com/package/keel-ceo).

<a id="systems"></a>

## Systems & experimental builds

| Project | Architecture | Explore |
|---|---|---|
| **[ThinAir](https://thinair.akshittiwari.cv/app)** | A browser modem sends files from speaker to microphone without Wi-Fi. Workers decode frames and verify the received file with SHA-256. | [Case study](https://akshittiwari.cv/work/thinair) |
| **[Wisp](https://wisp.akshittiwari.cv)** | A desktop companion for Windows and macOS. A Tauri 2 Rust core manages state and opens web views on demand. | [Releases](https://github.com/AkshitTiwarii/wisp-releases/releases/latest) |
| **[CAD Harness](https://cadharness.akshittiwari.cv)** | Measure AI-generated build123d parts with OpenCascade. Check holes, dimensions and volume before exporting STEP or STL. | [Case study](https://akshittiwari.cv/work/cadharness) |

<details>
<summary>Five projects with private source</summary>

These repositories are private. Use the resources in the tables above until the source is public.

- Doodlekit · `https://github.com/AkshitTiwarii/doodlekit`
- Kshitij Labs · `https://github.com/AkshitTiwarii/kshitij-labs`
- ThinAir · `https://github.com/AkshitTiwarii/ThinAir`
- Wisp · `https://github.com/AkshitTiwarii/wisp`
- CAD Harness · `https://github.com/AkshitTiwarii/cad-harness`

</details>
