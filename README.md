<h1 align="center">Akshit Tiwari · Open source</h1>
<p align="center">100 website animations · 12 zero-dependency web libraries · AI agent tools · Systems experiments</p>
<p align="center">
<a href="https://github.com/AkshitTiwarii/open-source"><img alt="GitHub Stars" src="https://img.shields.io/badge/GitHub-%E2%98%85_Star_this_repo-20262e?style=flat-square&amp;logo=github"></a>
<a href="https://akshittiwari.cv"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-akshittiwari.cv-12584b?style=flat-square"></a>
<a href="https://x.com/akshittiwarii"><img alt="X" src="https://img.shields.io/badge/X-%40akshittiwarii-171717?style=flat-square&amp;logo=x"></a>
<a href="#licenses"><img alt="License" src="https://img.shields.io/badge/Hub-MIT-535866?style=flat-square"></a>
<a href="https://akshittiwari.cv/open-source#libraries"><img alt="Live previews" src="https://img.shields.io/badge/Live-12_playgrounds-c44b25?style=flat-square"></a>
</p>
<p align="center">
<a href="docs/ANIMATIONS.md"><strong>Find an animation</strong></a> &nbsp; · &nbsp;
<a href="#run-all-12-libraries">Run the gallery</a> &nbsp; · &nbsp;
<a href="#walkthrough">Watch the tour</a> &nbsp; · &nbsp;
<a href="docs/PROJECTS.md">Project guide</a> &nbsp; · &nbsp;
<a href="llms.txt">Agent map</a>
</p>

<h2 align="center">Start with your coding agent</h2>
<p align="center">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/agents/openai-dark.svg"><img src="assets/agents/openai.svg" width="28" height="28" alt=""></picture> &nbsp; <strong>ChatGPT</strong> &nbsp; &nbsp; <img src="assets/agents/claude-color.svg" width="28" height="28" alt=""> &nbsp; <strong>Claude</strong> &nbsp; &nbsp; <picture><source media="(prefers-color-scheme: dark)" srcset="assets/agents/grok-dark.svg"><img src="assets/agents/grok.svg" width="28" height="28" alt=""></picture> &nbsp; <strong>Grok</strong> &nbsp; &nbsp; <img src="assets/agents/antigravity-color.svg" width="28" height="28" alt=""> &nbsp; <strong>Antigravity</strong>
</p>

Connect this repository or attach its ZIP. Copy a prompt using the button at the top right of its code block. Other agents can follow [AGENTS.md](AGENTS.md) too.

**Add one animation** · Replace the [example page](https://akshittiwari.cv/animations/contribution-skyline) with any [animation URL](https://akshittiwari.cv/animations) and choose where it belongs.

```text
Read AGENTS.md and animations.json in AkshitTiwarii/open-source.
Add this animation to my dashboard:
https://akshittiwari.cv/animations/contribution-skyline
Inspect the exact registry source and dependencies. Use my app’s conventions,
preserve existing changes, test the interaction and report the files changed.
```

**Set up all 12 libraries** · Start a local gallery in an isolated checkout.

```text
Set up Akshit Tiwari’s 12 web libraries in a fresh, isolated copy of the
open-source repository I’ve provided. Read AGENTS.md and catalog.json.
Check for Node 22+ and npm, inspect the setup script, then run npm run setup
and npm run check. Start npm run demo on loopback. If you have a browser,
verify all 12 cards, the foil hover and the confetti button. Keep Presence
disconnected. Report the local URL, installed versions, checks you actually
ran and any errors. Leave my app, global settings, credentials and agent
configuration untouched. If you lack files or a shell, give me the exact
local steps and stop there.
```

## Walkthrough

<p align="center">
<a href="assets/tour.mp4"><img src="assets/walkthrough.gif" width="760" alt="32-second walkthrough of the gallery, setup commands, Chartcoal example and agent tools"></a>
</p>
<p align="center">
<a href="assets/tour.mp4"><strong>Full video with sound · MP4</strong></a> &nbsp; · &nbsp;
<a href="docs/TOUR.md">Text version</a> &nbsp; · &nbsp;
<a href="assets/cover.jpg">Cover</a>
</p>

> [!TIP]
> ⭐ Star this umbrella repository to bookmark the entire collection, or click any project's Source Repo link below to dive into its standalone codebase.

[Run all 12 libraries](#run-all-12-libraries) · [Copy the agent prompt](SETUP-PROMPT.md) · [Web & motion](#web) · [AI agents](#agents) · [Systems](#systems) · [Agent map](llms.txt)

**Where to start** · [Draw a chart](https://chartcoal.akshittiwari.cv) · [Review an agent action](https://countersign.cv) · [Send a file through sound](https://thinair.akshittiwari.cv/app)

## Use a website animation

Browse [100 animations with install commands](docs/ANIMATIONS.md) or [preview them live](https://akshittiwari.cv/animations). Search from this checkout with Node 22+.

```sh
node scripts/animation.mjs search "liquid glass"
node scripts/animation.mjs show contribution-skyline
```

For full source as JSON, run `node scripts/animation.mjs source contribution-skyline`. The [animation catalog](animations.json) lists the exact registry URL and install command for each effect.

## How to explore

1. **Try it.** Open the [live collection](https://akshittiwari.cv/open-source) or select a project name below.
2. **Copy a snippet.** Choose one library. For example, run `npm install chartcoal` and paste this into a JavaScript module.

   ```js
   import { chart } from 'chartcoal';

   const svg = chart({ type: 'bar', data: { Mon: 3, Tue: 5, Wed: 4 } });
   console.log(svg);
   ```

3. **Read the implementation.** Follow **Source Repo** for code, issues and releases. Entries with a package, release or case study link have that public resource available instead.

## Run all 12 libraries

From a fresh checkout with **Node.js 22+ and npm**, run the following commands. The first run needs internet access.

```sh
npm run setup
npm run demo
```

Open [the local gallery](http://127.0.0.1:4173/). Hover over Holofoil, throw confetti with Toran, or see a Keyart cover inside a Lunetta laptop. Presence connects to a hosted room only if you choose **Join hosted demo**. Stop the server with Ctrl+C.

[Agent instructions](AGENTS.md) · [Machine-readable catalog](catalog.json) · [Working examples](demo/examples.mjs)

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

## Contribute

Found a stale link or an example that fails on your platform? [Contribute a correction](CONTRIBUTING.md). For code changes, use the project’s own repository.

## Licenses

The original hub code and documentation use the [MIT license](LICENSE). The [project guide](docs/PROJECTS.md) lists source access, licenses and media credits. Agent logos come from [Lobe Icons](https://github.com/lobehub/lobe-icons) ([license](assets/agents/LICENSE)). Trademarks belong to their owners. Each project sets its own terms. Check its license before reuse, including separate artwork and model terms. This index grants no additional rights to those projects.

---

Built by **[Akshit Tiwari](https://akshittiwari.cv)** · [GitHub](https://github.com/AkshitTiwarii) · [X @akshittiwarii](https://x.com/akshittiwarii) · [GitHub Sponsors](https://github.com/sponsors/AkshitTiwarii) · [Buy Me a Coffee](https://buymeacoffee.com/akshittiwarii)
