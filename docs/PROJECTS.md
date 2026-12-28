# Project guide

[Collection](../README.md) · [Agent instructions](../AGENTS.md) · [Machine-readable catalog](../catalog.json)

Use `npm run catalog -- chartcoal` to inspect a record without installing packages. Substitute any project ID. The gallery runs only the web examples.

## Web and motion

| Project | First test and limitation | Source | License observed |
|---|---|---|---|
| [Pocket Worlds](https://pocketworlds.akshittiwari.cv) | Mount one scene in a sized container. Review the pinned modules before redistribution. | [GitHub](https://github.com/AkshitTiwarii/pocket-worlds) | No license file found |
| [Presence](https://presence.akshittiwari.cv) | Try two local tabs first. Internet sessions require transport and access controls. | [GitHub](https://github.com/AkshitTiwarii/presence-room) | MIT |
| [Blinkkin](https://blinkkin.akshittiwari.cv) | Reuse a seed for a consistent face. Provide a text name for assistive technology. | [GitHub](https://github.com/AkshitTiwarii/blinkkin) | MIT |
| [Doodlekit](https://doodlekit.akshittiwari.cv) | Start with the rocket sticker. Check the art license separately from the code. | Private | MIT code, CC0 stickers |
| [Holofoil](https://holofoil.akshittiwari.cv) | Test on touch screens and offer a static finish when motion is reduced. | [GitHub](https://github.com/AkshitTiwarii/holofoil) | MIT |
| [Partenza](https://partenza.akshittiwari.cv) | Try a short label first. Check font coverage for every glyph. | [GitHub](https://github.com/AkshitTiwarii/partenza) | MIT, see FONTS.md |
| [Penned](https://penned.akshittiwari.cv) | Apply a mark after layout settles. Recheck wrapping after fonts load. | [GitHub](https://github.com/AkshitTiwarii/penned) | MIT |
| [Chartcoal](https://chartcoal.akshittiwari.cv) | Test a small data series. Supply the values in an accessible table as well. | [GitHub](https://github.com/AkshitTiwarii/chartcoal) | MIT |
| [Keyart](https://keyart.akshittiwari.cv) | Keep inputs stable for repeatable covers. Check font terms before embedding. | [GitHub](https://github.com/AkshitTiwarii/keyart) | MIT, see FONTS.md |
| [Lunetta](https://lunetta.akshittiwari.cv) | Try a local screenshot. Remote images can restrict canvas exports. | [GitHub](https://github.com/AkshitTiwarii/lunetta) | MIT |
| [Decoupage](https://decoupage.akshittiwari.cv) | Register elements once in the browser. Defer registration during server rendering. | [GitHub](https://github.com/AkshitTiwarii/decoupage) | MIT |
| [Toran](https://toran.akshittiwari.cv) | Start with a manual trigger. Test dates and reduced motion before scheduling. | [GitHub](https://github.com/AkshitTiwarii/toran) | MIT |

## Agent tools and research

| Project | First test and limitation | Source | License observed |
|---|---|---|---|
| [Countersign](https://countersign.cv) | Test an approval rule with a harmless command. Actions outside the enforcement path need separate controls. | [GitHub](https://github.com/AkshitTiwarii/countersign) | Apache-2.0 |
| [Keel](https://keel.akshittiwari.cv) | Define one mission and its evidence. Review side effects before giving an agent write access. | [GitHub](https://github.com/AkshitTiwarii/keel) | MIT |
| [Mantle](https://mantle.akshittiwari.me) | Search for one connector. Review its publisher and permissions before installation. | [GitHub](https://github.com/AkshitTiwarii/mantle) | MIT |
| [Kshitij Labs](https://kshitij.akshittiwari.cv) | Use a sample invoice. Compare totals to the original document and review extraction errors. | Private | No license file found |

## Systems experiments

| Project | First test and limitation | Source | License observed |
|---|---|---|---|
| [ThinAir](https://thinair.akshittiwari.cv/app) | Use two nearby devices and a tiny file. Allow microphone access and minimize room noise. | Private | MIT |
| [Wisp](https://wisp.akshittiwari.cv) | Choose the release matching your desktop OS. Check platform permissions before enabling integrations. | Private | Apache-2.0 |
| [CAD Harness](https://cadharness.akshittiwari.cv) | Compare a known part against expected dimensions. Geometry checks alone cannot establish manufacturability. | Private | No license file found |

## Reuse and credits

These observations reflect the reviewed versions. Check the exact release before redistribution. Public access alone does not grant a license. Where no terms were found, ask the owner before reusing code. A public package or binary can have separate terms from a private repository.

The [hub license](../LICENSE) covers its original scripts, examples and documentation. Linked software, logos, project artwork, the cover and tour (including its soundtrack) are excluded. The gallery bundles Geist, Geist Mono and Instrument Serif under their [OFL notices](../demo/fonts/).

## Troubleshooting

- **Setup fails** — use Node 22 or later. Check connectivity to npm and GitHub. If a checksum differs, review the source revision before updating the catalog.
- **Gallery is blank** — use the URL printed by `npm run demo`. Opening the HTML directly skips the module map.
- **A project link requires access** — follow its demo, package or release link from the collection. Report stale links via [Contributing](../CONTRIBUTING.md).
