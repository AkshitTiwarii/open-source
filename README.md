<h1 align="center">Akshit Tiwari · Open source</h1>
<p align="center">141 website animations · Web libraries · Open-source agent tools</p>
<p align="center">
<a href="https://github.com/AkshitTiwarii/open-source"><img alt="GitHub Stars" src="https://img.shields.io/badge/GitHub-%E2%98%85_Star_this_repo-20262e?style=flat-square&amp;logo=github"></a>
<a href="https://akshittiwari.cv"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-akshittiwari.cv-12584b?style=flat-square"></a>
<a href="https://x.com/akshittiwarii"><img alt="X" src="https://img.shields.io/badge/X-%40akshittiwarii-171717?style=flat-square&amp;logo=x"></a>
<a href="#licenses"><img alt="License" src="https://img.shields.io/badge/Hub-MIT-535866?style=flat-square"></a>
<a href="https://akshittiwari.cv/open-source#libraries"><img alt="Live previews" src="https://img.shields.io/badge/Live-12_playgrounds-c44b25?style=flat-square"></a>
</p>
<p align="center">
<a href="docs/ANIMATIONS.md"><strong>Find an animation</strong></a> &nbsp; · &nbsp;
<a href="docs/NPM.md"><strong>Browse npm packages</strong></a> &nbsp; · &nbsp;
<a href="#run-all-12-libraries">Run the gallery</a> &nbsp; · &nbsp;
<a href="#walkthrough">Watch the tour</a> &nbsp; · &nbsp;
<a href="docs/EXPANDED.md">Expanded directory</a> &nbsp; · &nbsp;
<a href="llms.txt">Agent map</a>
</p>

Use this repository to bring an effect from [my animation gallery](https://akshittiwari.cv/animations) into your own website. Each entry connects a working preview to its source files, installation command and instructions for a coding agent.

**Choose what you want to build**

| Goal | Start here |
|---|---|
| Add one interaction to an existing app | Find it in the [animation directory](docs/ANIMATIONS.md). Preview it, inspect its source, then run its install command in your app. |
| Install a library or update an existing one | Find the latest release in the [npm directory](docs/NPM.md). Each row includes a versioned install command, original documentation and a link to the published archive. |
| Experiment before changing your app | [Run the local gallery](#run-all-12-libraries) in a separate checkout. It demonstrates twelve libraries and leaves your application untouched. |
| Work with a coding agent | Copy a prompt below or explore the [agent tools](#agents) for approvals, planning and discovery. |

You can use the directory directly in your browser. Cloning is only necessary for the local examples and offline command-line tools.

## Connect with MCP

[Open Motion Lab](https://akshittiwari.cv/connect) to copy the prompt, choose a compatible client and review what your agent can read. After the hosted service is configured, run the following in Codex.

```sh
codex mcp add akshit-motion --url https://akshittiwari.cv/api/mcp
```

Approve the requesting client in your browser. Ask it to search the catalog, preview an animation or look up a project. To see the component alongside its source, call `get_animation` with `{"slug":"image-loader","preview":true,"source":true}`. Text-only clients can open the returned `previewUrl`. Access lasts one day and can be revoked at the connection page. The gallery, registry and offline tools remain public.

<h2 align="center">Start with your coding agent</h2>
<p align="center">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/agents/openai-dark.svg"><img src="assets/agents/openai.svg" width="28" height="28" alt=""></picture> &nbsp; <strong>ChatGPT</strong> &nbsp; &nbsp; <img src="assets/agents/claude-color.svg" width="28" height="28" alt=""> &nbsp; <strong>Claude</strong> &nbsp; &nbsp; <picture><source media="(prefers-color-scheme: dark)" srcset="assets/agents/grok-dark.svg"><img src="assets/agents/grok.svg" width="28" height="28" alt=""></picture> &nbsp; <strong>Grok</strong> &nbsp; &nbsp; <img src="assets/agents/antigravity-color.svg" width="28" height="28" alt=""> &nbsp; <strong>Antigravity</strong>
</p>

Open this repository in your agent’s workspace or attach its ZIP. For integration, also give the agent access to the app you want to change. Copy a prompt using the button at the top right of its code block. Other agents can follow [AGENTS.md](AGENTS.md) too.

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
<a href="assets/tour.mp4"><img src="assets/walkthrough.gif" width="760" alt="Gallery setup and Chartcoal walkthrough"></a>
</p>
<p align="center">
<a href="assets/tour.mp4"><strong>Extended video with sound · MP4</strong></a> &nbsp; · &nbsp;
<a href="docs/TOUR.md">Text version</a> &nbsp; · &nbsp;
<a href="assets/cover.jpg">Cover</a>
</p>

⭐ Star this repository to bookmark the collection. Follow each library’s **Source Repo** link for its implementation, issues and releases.

## Use a website animation

Browse [141 animations with install commands](docs/ANIMATIONS.md) or [preview them live](https://akshittiwari.cv/animations). For example, to add a [Contribution Skyline](https://akshittiwari.cv/animations/contribution-skyline) to a dashboard, review its [source files](registry/contribution-skyline.json) and run this command in your shadcn-configured application.

```sh
npx shadcn@latest add https://akshittiwari.cv/r/contribution-skyline.json
```

Review the proposed changes before accepting them. Import the component from the path your installer creates. Each effect has different requirements, so check its preview page for props and browser support.

To search from a checkout instead, use Node 22+ in this repository.

```sh
node scripts/animation.mjs search "liquid glass"
node scripts/animation.mjs show contribution-skyline
```

For full source as JSON, run `node scripts/animation.mjs source contribution-skyline`. The [animation catalog](animations.json) lists the exact registry URL and install command for each effect.

Use `node scripts/animation.mjs offline contribution-skyline` to read the saved files without a network connection. The [sync workflow](https://github.com/AkshitTiwarii/open-source/actions/workflows/animations.yml) checks the website registry hourly for new entries.

## Find a published package

The [npm directory](docs/NPM.md) updates automatically when new releases appear on npm. It includes packages that do not yet have a gallery example. The local gallery keeps its tested versions, so it can differ from the latest release.

Use Node.js in this checkout to list packages or inspect one release. These commands only read local files.

```sh
node scripts/npm.mjs
node scripts/npm.mjs chartcoal
```

**Copy this prompt to install or upgrade a package**

```text
Read npm.json in AkshitTiwarii/open-source and find chartcoal.
Compare its latest release with my app's installed version. Read its published
README and llms.txt, check peer dependencies and flag any breaking changes.
Install or upgrade it with my project's package manager, update affected
imports and run the project checks. Report the version and files changed.
```

## Try a library without the gallery

1. **Try it.** Open the [live collection](https://akshittiwari.cv/open-source) or select a project name below.
2. **Copy a snippet.** Choose one library. For example, run `npm install chartcoal` and paste this into a JavaScript module.

   ```js
   import { chart } from 'chartcoal';

   const svg = chart({ type: 'bar', data: { Mon: 3, Tue: 5, Wed: 4 } });
   console.log(svg);
   ```

3. **Read the implementation.** Follow **Source Repo** for code, issues and releases.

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

These libraries have public source repositories. Choose one to use in your project. The [expanded directory](docs/EXPANDED.md) also documents the additional package in the local gallery and its optional adapters.

| Playground | What it does | Install or download | Code |
|---|---|---|---|
| **[Pocket Worlds](https://pocketworlds.akshittiwari.cv)** | Mount a miniature landscape in a header or footer. | [`worlds.mjs`](https://raw.githubusercontent.com/AkshitTiwarii/pocket-worlds/10fdaa3413013f4416bca83afc530aec8b6bea41/worlds.mjs) | [Source Repo](https://github.com/AkshitTiwarii/pocket-worlds) |
| **[Presence](https://presence.akshittiwari.cv)** | Add shared cursors, reactions and drawing to a page. | [`npm install presence-room`](https://www.npmjs.com/package/presence-room) | [Source Repo](https://github.com/AkshitTiwarii/presence-room) |
| **[Blinkkin](https://blinkkin.akshittiwari.cv)** | Generate a stateful SVG avatar from a seed. | [`npm install blinkkin`](https://www.npmjs.com/package/blinkkin) | [Source Repo](https://github.com/AkshitTiwarii/blinkkin) |
| **[Holofoil](https://holofoil.akshittiwari.cv)** | Tilt a foil finish toward the pointer. | [`npm install holofoil`](https://www.npmjs.com/package/holofoil) | [Source Repo](https://github.com/AkshitTiwarii/holofoil) |
| **[Partenza](https://partenza.akshittiwari.cv)** | Render split-flap boards, flip clocks and LED displays. | [`npm install partenza`](https://www.npmjs.com/package/partenza) | [Source Repo](https://github.com/AkshitTiwarii/partenza) |
| **[Penned](https://penned.akshittiwari.cv)** | Animate an underline, circle or highlight on live text. | [`npm install penned`](https://www.npmjs.com/package/penned) | [Source Repo](https://github.com/AkshitTiwarii/penned) |
| **[Chartcoal](https://chartcoal.akshittiwari.cv)** | Turn data into hand-drawn SVG charts. | [`npm install chartcoal`](https://www.npmjs.com/package/chartcoal) | [Source Repo](https://github.com/AkshitTiwarii/chartcoal) |
| **[Keyart](https://keyart.akshittiwari.cv)** | Generate repeatable cover art from a title. | [`npm install @akshittiwari/keyart`](https://www.npmjs.com/package/@akshittiwari/keyart) | [Source Repo](https://github.com/AkshitTiwarii/keyart) |
| **[Lunetta](https://lunetta.akshittiwari.cv)** | Frame screenshots in SVG phones, laptops and browsers. | [`npm install lunetta`](https://www.npmjs.com/package/lunetta) | [Source Repo](https://github.com/AkshitTiwarii/lunetta) |
| **[Decoupage](https://decoupage.akshittiwari.cv)** | Compose paper notes, tape and stamps as custom elements. | [`npm install decoupage`](https://www.npmjs.com/package/decoupage) | [Source Repo](https://github.com/AkshitTiwarii/decoupage) |
| **[Toran](https://toran.akshittiwari.cv)** | Schedule seasonal decorations or trigger a scene on demand. | [`npm install @akshittiwari/toran`](https://www.npmjs.com/package/@akshittiwari/toran) | [Source Repo](https://github.com/AkshitTiwarii/toran) |

<a id="agents"></a>

## Open-source agent tools

| Project | Engineering focus | Explore |
|---|---|---|
| **[Countersign](https://countersign.cv)** | An action firewall evaluates agent commands against policy, requests approval for risky actions and records decisions. | [Source Repo](https://github.com/AkshitTiwarii/countersign) |
| **[Keel](https://keel.akshittiwari.cv)** | A company framework for coding agents. Plain files hold goals, ranked missions and evidence for each stage. | [Source Repo](https://github.com/AkshitTiwarii/keel) |
| **[Mantle](https://mantle.akshittiwari.me)** | Search 47,000+ skills, MCP connectors and plugins. Check an agent workspace for configuration problems. | [Source Repo](https://github.com/AkshitTiwarii/mantle) |

For Keel’s command list, run [`npx keel-ceo --help`](https://www.npmjs.com/package/keel-ceo).

## Contribute

Found a stale link or an example that fails on your platform? [Contribute a correction](CONTRIBUTING.md). For code changes, use the project’s own repository.

## Licenses

The original hub code and documentation use the [MIT license](LICENSE). The [project guide](docs/PROJECTS.md) lists source access, licenses and media credits. Agent logos come from [Lobe Icons](https://github.com/lobehub/lobe-icons) ([license](assets/agents/LICENSE)). Trademarks belong to their owners. Each project sets its own terms. Check its license before reuse, including separate artwork and model terms. This index grants no additional rights to those projects.

---

Built by **[Akshit Tiwari](https://akshittiwari.cv)** · [GitHub](https://github.com/AkshitTiwarii) · [X @akshittiwarii](https://x.com/akshittiwarii) · [GitHub Sponsors](https://github.com/sponsors/AkshitTiwarii) · [Buy Me a Coffee](https://buymeacoffee.com/akshittiwarii)

## Library documentation

- [Pocket Worlds](https://akshittiwari.cv/libraries/pocket-worlds)
- [Presence](https://akshittiwari.cv/libraries/presence-room)
- [Blinkkin](https://akshittiwari.cv/libraries/blinkkin)
- [Doodlekit](https://akshittiwari.cv/libraries/doodlekit)
- [Holofoil](https://akshittiwari.cv/libraries/holofoil)
- [Partenza](https://akshittiwari.cv/libraries/partenza)
- [Penned](https://akshittiwari.cv/libraries/penned)
- [Chartcoal](https://akshittiwari.cv/libraries/chartcoal)
- [Keyart](https://akshittiwari.cv/libraries/keyart)
- [Lunetta](https://akshittiwari.cv/libraries/lunetta)
- [Decoupage](https://akshittiwari.cv/libraries/decoupage)
- [Toran](https://akshittiwari.cv/libraries/toran)

[Built with my libraries](https://akshittiwari.cv/showcase) accepts live projects for review. Credit is optional.

## Attribution (Optional)

No visible credit is required. The collection adds no badges. See each UI library for optional credit controls. Keep applicable license notices when distributing code.

## Colophon / Credit Snippet

    Built with [Akshit Tiwari libraries](https://akshittiwari.cv/open-source)

    Built with <a href="https://akshittiwari.cv/open-source">Akshit Tiwari libraries</a>
