[![npm](https://img.shields.io/npm/v/blinkkin?style=flat-square)](https://www.npmjs.com/package/blinkkin) [![Weekly downloads](https://img.shields.io/npm/dw/blinkkin?style=flat-square)](https://www.npmjs.com/package/blinkkin) [![Bundle size](https://img.shields.io/bundlephobia/minzip/blinkkin?style=flat-square)](https://bundlephobia.com/package/blinkkin) [![Direct dependencies](https://img.shields.io/badge/dependencies-0-238636?style=flat-square)](https://www.npmjs.com/package/blinkkin?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/blinkkin/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/blinkkin?style=flat-square)](https://github.com/AkshitTiwarii/blinkkin/stargazers)

# Blinkkin

Create an animated SVG avatar from a seed and a state.

**[Try the live playground](https://blinkkin.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install blinkkin
```

```js
import { blinkkin } from 'blinkkin';
console.log(blinkkin('Akshit', 'Idle', { size: 96 }));
```

[![Blinkkin, 300 animated SVG avatars and icons](https://raw.githubusercontent.com/AkshitTiwarii/blinkkin/main/.github/blinkkin.png)](https://blinkkin.akshittiwari.cv/)

Give a profile a face that follows the cursor. Let a send button celebrate when the message lands. Pick from **300 animated SVGs** in 20 collections, each with 12 states and four silhouettes.

**[Explore the library](https://blinkkin.akshittiwari.cv/library/) · [Try the playground](https://blinkkin.akshittiwari.cv/docs/) · [npm](https://www.npmjs.com/package/blinkkin) · [AI integration guide](AI-GUIDE.md)**

## Get started

~~~sh
npm install blinkkin
~~~

~~~tsx
import { FacesAvatar, FacesAvatarGroup } from "blinkkin/faces"

export function Profile() {
  return <FacesAvatar name="Maria Mitchell" size={56} interactive />
}

export function Team() {
  return <FacesAvatarGroup names={["Ari", "Rei", "Zoe"]} max={2} avoidDuplicates interactive />
}
~~~

React 18.2 or 19 is a peer for the React entry points. No provider or stylesheet is needed. The core module has no runtime dependencies.

| Import | Use |
| --- | --- |
| blinkkin/react | Avatar and AvatarGroup across the catalog |
| blinkkin/server | Avatar rendered as a picture with a reduced-motion fallback |
| blinkkin | The framework-independent SVG renderer and DOM controller |

All 20 collection entry points share the renderer. For example, use PostcardsAvatar from blinkkin/postcards or KeycapsAvatar from blinkkin/keycaps. Find the full list in catalog.json. Collection paths restrict design selection. Their bundles still include the shared artwork engine.

Pass avatar="Mira" to pin a Faces design or name to choose within the collection. Set interactive for gaze tracking, motion="hover" for motion on hover, src for a profile photo with SVG fallback, or alt for an accessible label. Keep the default empty alt for decoration. Pass state, size, shape, palette, accent, eyes, speed, marks, mirror and season directly as props. Use the exact values in the TypeScript definitions. See AI-GUIDE.md for integration notes.

## One from each collection

<p align="center">
<img src="svg/pivot.svg" width="58" alt="Pivot">
<img src="svg/query.svg" width="58" alt="Query">
<img src="svg/nib.svg" width="58" alt="Nib">
<img src="svg/hush.svg" width="58" alt="Hush">
<img src="svg/dotcom.svg" width="58" alt="Dotcom">
<img src="svg/folio.svg" width="58" alt="Folio">
<img src="svg/north.svg" width="58" alt="North">
<img src="svg/muse.svg" width="58" alt="Muse">
<img src="svg/iris.svg" width="58" alt="Iris">
<img src="svg/laurel.svg" width="58" alt="Laurel">
<img src="svg/hello.svg" width="58" alt="Hello">
<img src="svg/focus.svg" width="58" alt="Focus">
<img src="svg/badge.svg" width="58" alt="Badge">
<img src="svg/king.svg" width="58" alt="King">
<img src="svg/rotor.svg" width="58" alt="Rotor">
<img src="svg/strata.svg" width="58" alt="Strata">
<img src="svg/cube.svg" width="58" alt="Cube">
<img src="svg/reef.svg" width="58" alt="Reef">
<img src="svg/command.svg" width="58" alt="Command">
<img src="svg/beaconhill.svg" width="58" alt="Beaconhill">
</p>

[Browse the standalone SVGs](svg/) or copy a file into your app. The idle animation runs without JavaScript.

~~~html
<img src="/svg/pivot.svg" width="48" height="48" alt="Pivot">
~~~

<details>
<summary>Find all 300 designs by use case</summary>

| Mark | Place it in | Collection |
| --- | --- | --- |
| Pivot | Portfolio logo | Identity |
| Ribbon | Studio signature | Identity |
| Tandem | Team avatar | Identity |
| Echo | Audio profile | Identity |
| Facet | Project cover | Identity |
| Ping | Availability | Actions |
| Aside | Contact link | Actions |
| Relay | Send message | Actions |
| Keep | Bookmark | Actions |
| Cheer | Appreciation | Actions |
| Tempo | Loading | Feedback |
| Scout | Search | Feedback |
| Bravo | Confirmation | Feedback |
| Drift | Offline | Feedback |
| Detour | 404 page | Feedback |
| Query | Help center | Type |
| Bang | Alert | Type |
| Join | Collaboration | Type |
| Count | Topics | Type |
| Mention | Social handle | Type |
| Pause | Reading break | Type |
| Split | Discount | Type |
| Note | Footnotes | Type |
| Quote | Testimonial | Type |
| Stack | Code snippet | Type |
| Ratio | Aspect ratio | Type |
| Equal | Comparison | Type |
| Insert | Add item | Type |
| Dash | Remove item | Type |
| More | More options | Type |
| Nib | Illustrator | Studio |
| Roller | Theme switcher | Studio |
| Vector | Design files | Studio |
| Swatch | Palette tool | Studio |
| Crop | Image editor | Studio |
| Frame | Photo gallery | Studio |
| Measure | Dimensions | Studio |
| Chisel | Typography | Studio |
| Pinch | Color picker | Studio |
| Flash | Camera | Studio |
| Curve | Pen tool | Studio |
| Mist | Street art | Studio |
| Cut | Trim selection | Studio |
| Wash | Painting | Studio |
| Loom | Patterns | Studio |
| Hush | Headphone mode | Sound |
| Loop | Playlist | Sound |
| Groove | Now playing | Sound |
| Booth | Radio | Sound |
| Beat | Metronome | Sound |
| Amp | Speaker | Sound |
| Solo | Musician | Sound |
| Reel | Podcast archive | Sound |
| Fader | Audio settings | Sound |
| Take | Voice memo | Sound |
| Keys | Composer | Sound |
| Crate | Album collection | Sound |
| Wave | Audio levels | Sound |
| Cue | Play clip | Sound |
| Broadcast | Live stream | Sound |
| Dotcom | Developer avatar | Hardware |
| Pocket | Mobile apps | Hardware |
| Arcade | Game project | Hardware |
| Click | Input device | Hardware |
| Shift | Shortcut | Hardware |
| Cache | Save draft | Hardware |
| Chip | Processor | Hardware |
| Cable | Integration | Hardware |
| Beam | Display | Hardware |
| Battery | Power status | Hardware |
| Rack | Hosting | Hardware |
| Lens | Video call | Hardware |
| Print | Print page | Hardware |
| Pad | Numeric input | Hardware |
| Signal | Wi-Fi | Hardware |
| Folio | Project folder | Paper |
| Index | Table of contents | Paper |
| Letter | Newsletter | Paper |
| Scribe | Writing | Paper |
| Edition | Latest article | Paper |
| Spine | Book review | Paper |
| Leaflet | Brochure | Paper |
| Tab | New tab | Paper |
| Scroll | Reading history | Paper |
| Date | Booking calendar | Paper |
| Clip | Attachment | Paper |
| Copy | Copy link | Paper |
| Memo | Sticky note | Paper |
| Box | Archive | Paper |
| Draft | Edit document | Paper |
| North | Orientation | Directions |
| Route | Itinerary | Directions |
| Marker | Location | Directions |
| Home | Homepage | Directions |
| Portal | External link | Directions |
| Turn | Undo | Directions |
| Rise | Back to top | Directions |
| Fetch | Download | Directions |
| Fork | Choose path | Directions |
| Flag | Milestone | Directions |
| Globe | Language | Directions |
| Sweep | Discover | Directions |
| Ladder | Progress | Directions |
| Bridge | Connect | Directions |
| Exit | Sign out | Directions |
| Muse | Creative profile | Faces |
| Page | Writer profile | Faces |
| Pilot | Founder profile | Faces |
| Vibe | Music curator | Faces |
| Noon | Community host | Faces |
| Pixel | Game designer | Faces |
| Nova | Creator profile | Faces |
| Lux | Photographer | Faces |
| Pace | Coach profile | Faces |
| Mira | Reviewer | Faces |
| Rue | Editor profile | Faces |
| Lark | Speaker profile | Faces |
| Tess | Product designer | Faces |
| Ivy | Mentor profile | Faces |
| Neo | Developer profile | Faces |
| Iris | Studio logo | Emblems |
| Orbit | Research lab | Emblems |
| Plex | Collective | Emblems |
| Spool | Thread | Emblems |
| Grid | Project grid | Emblems |
| Fuse | Creative coding | Emblems |
| Knot | Partnership | Emblems |
| Prism | Art direction | Emblems |
| Ripple | Meditation | Emblems |
| Twist | Brand designer | Emblems |
| Plume | Editorial logo | Emblems |
| Mosaic | Community | Emblems |
| Vault | Private project | Emblems |
| Crest | Featured work | Emblems |
| Bloom | Growth | Emblems |
| Laurel | Award | Rewards |
| Seal | Verified | Rewards |
| Prize | Giveaway | Rewards |
| Crown | Premium tier | Rewards |
| Medal | Achievement | Rewards |
| Bolt | Fast delivery | Rewards |
| Spark | New feature | Rewards |
| Token | Credits | Rewards |
| Pass | Event ticket | Rewards |
| Gift | Thank you | Rewards |
| Tag | Price | Rewards |
| Bag | Shop | Rewards |
| Cart | Checkout | Rewards |
| Tip | Support a creator | Rewards |
| Rocket | Launch | Rewards |
| Hello | Welcome | Reactions |
| Glee | High score | Reactions |
| Hmm | Pending | Reactions |
| Blush | Compliment | Reactions |
| Wow | Milestone | Reactions |
| Phew | Recovery | Reactions |
| Ouch | Error | Reactions |
| Quirk | Randomizer | Reactions |
| Sleepy | Away | Reactions |
| Hooray | Congratulations | Reactions |
| Chill | Out of office | Reactions |
| Doubt | Review needed | Reactions |
| Gasp | New release | Reactions |
| Lucky | Daily draw | Reactions |
| Flushed | Rate limit | Reactions |
| Focus | Deep work | Reactions |
| Cheers | Thank you | Reactions |
| Giggle | Reaction | Reactions |
| Mellow | All clear | Reactions |
| Puzzled | Help | Reactions |
| Shell | Command line | Modules |
| Volt | Power mode | Modules |
| Duet | Pair session | Modules |
| Ticker | Live market | Modules |
| Meter | Usage limit | Modules |
| Codec | Transcoding | Modules |
| Bot | Chat agent | Modules |
| Core | Compute | Modules |
| Router | Network | Modules |
| Modem | Dialing | Modules |
| Badge | Staff profile | Modules |
| Deck | Slideshow | Modules |
| Dial | Tuning | Modules |
| Switch | Preferences | Modules |
| Drive | Cloud backup | Modules |
| Inbox | Messages | Modules |
| Patch | Release notes | Modules |
| Pointer | Remote control | Modules |
| Channel | Broadcasting | Modules |
| Dock | Device pairing | Modules |
| Byte | Developer alias | Bitmaps |
| Wizard | Setup wizard | Bitmaps |
| Quest | Quest giver | Bitmaps |
| Bop | Playlist owner | Bitmaps |
| Shade | Private browsing | Bitmaps |
| King | Leaderboard | Bitmaps |
| Hood | Incognito | Bitmaps |
| Coder | Code review | Bitmaps |
| Ranger | Guide | Bitmaps |
| Brush | Pixel artist | Bitmaps |
| Gamer | Player one | Bitmaps |
| Trek | Explorer | Bitmaps |
| Junior | New member | Bitmaps |
| Chief | Moderator | Bitmaps |
| Cloud | Sync profile | Bitmaps |
| Sail | Team captain | Bitmaps |
| Glitch | Debug tools | Bitmaps |
| Latch | Vault profile | Bitmaps |
| Bento | Arcade menu | Bitmaps |
| Comet | Speed run | Bitmaps |
| Rotor | Motion studio | Patterns |
| Offset | Print shop | Patterns |
| Synapse | Research | Patterns |
| Helix | Tech collective | Patterns |
| Fold | Design journal | Patterns |
| Quilt | Community | Patterns |
| Vortex | Refresh | Patterns |
| Optic | Photography | Patterns |
| Nest | Family account | Patterns |
| Chime | Notification | Patterns |
| Knurl | Prototype | Patterns |
| Delta | Change log | Patterns |
| Woven | Collaboration | Patterns |
| Burst | Featured work | Patterns |
| Halo | Presence | Patterns |
| Strata | Layers | Patterns |
| Lattice | Framework | Patterns |
| Pillar | Architecture | Patterns |
| Turbine | Build status | Patterns |
| Petal | Wellbeing | Patterns |
| Branch | Version history | Workspace |
| Terminal | Run script | Workspace |
| Braces | Code example | Workspace |
| Beacon | Service health | Workspace |
| Database | Data storage | Workspace |
| Timer | Focus timer | Workspace |
| Shield | Verified account | Workspace |
| Key | Access token | Workspace |
| Lock | Secure area | Workspace |
| Tools | Maintenance | Workspace |
| Cube | Package | Workspace |
| Link | Copy link | Workspace |
| Chart | Analytics | Workspace |
| Ticket | Support | Workspace |
| Compass | Discover | Workspace |
| Wallet | Checkout | Workspace |
| Bell | Alerts | Workspace |
| Filter | Filter results | Workspace |
| Bin | Delete | Workspace |
| Mug | Coffee break | Workspace |
| Satin | Creative studio | Prisms |
| Fluorite | Color tools | Prisms |
| Flux | Live stream | Prisms |
| Ion | Energy tracker | Prisms |
| Sonar | Podcast cover | Prisms |
| Reef | Wellness app | Prisms |
| Vinyl | Album cover | Prisms |
| Trefoil | Collective | Prisms |
| Lumen | Light mode | Prisms |
| Eddy | Sync engine | Prisms |
| Silk | Textile label | Prisms |
| Tidal | Ocean monitoring | Prisms |
| Aster | Featured work | Prisms |
| Axon | Research lab | Prisms |
| Glint | Highlight | Prisms |
| Phase | Focus session | Prisms |
| Caldera | Activity heatmap | Prisms |
| Orbitals | Science profile | Prisms |
| Hertz | Sound design | Prisms |
| Velvet | Artist avatar | Prisms |
| Command | Command palette | Keycaps |
| Return | Submit | Keycaps |
| Eject | Disconnect drive | Keycaps |
| ShiftKey | Keyboard shortcut | Keycaps |
| Spacebar | Pause playback | Keycaps |
| Tabulate | Next field | Keycaps |
| Escape | Close overlay | Keycaps |
| Option | Alternate action | Keycaps |
| Erase | Clear text | Keycaps |
| Caps | Caps lock | Keycaps |
| Hotkey | Favorite shortcut | Keycaps |
| Unmute | Turn on audio | Keycaps |
| Rewind | Skip backward | Keycaps |
| Capture | Take screenshot | Keycaps |
| Compose | Create document | Keycaps |
| Beaconhill | Coastal guide | Postcards |
| Summit | Mountain trail | Postcards |
| Mirage | Desert retreat | Postcards |
| Fjord | Sailing club | Postcards |
| Metro | City guide | Postcards |
| Oasis | Travel journal | Postcards |
| Liftoff | Launch day | Postcards |
| Tundra | Winter holiday | Postcards |
| Mesa | National park | Postcards |
| Crossing | Community bridge | Postcards |
| Breeze | Wind power | Postcards |
| Haven | Weekend cabin | Postcards |
| BlueMoon | Night sky | Postcards |
| Highlands | Outdoor camp | Postcards |
| Sundown | Evening radio | Postcards |

</details>

## A contact button that responds to a real request

~~~html
<button type="button" id="send"><span id="mark" aria-hidden="true"></span> Send message</button>
<span role="status" id="result"></span>
~~~

~~~js
import { mountBlinkkin } from "blinkkin"

const send = document.querySelector("#send")
const status = document.querySelector("#result")
const actor = mountBlinkkin(document.querySelector("#mark"), "Relay", "Idle", {
  size: 32, shape: "Squircle", area: send
})
send.onclick = async () => {
  send.disabled = true
  status.textContent = "Sending…"
  try {
    await actor.run(async () => {
      const response = await fetch("/api/contact", { method: "POST", body: new FormData(document.querySelector("form")) })
      if (!response.ok) throw Error("Send failed")
    }, { pending: "Uploading" })
    status.textContent = "Message sent."
  } catch {
    status.textContent = "Unable to send. Try again."
  } finally { send.disabled = false }
}
// On teardown, call actor.destroy() and remove the event handler.
~~~

Use your own form element and endpoint. The component follows the pointer and respects reduced motion. Keep meaningful status text in your interface.

## Static generation

~~~js
import { blinkkin } from "blinkkin"
const svg = blinkkin("Pivot", "Idle", { shape: "Circle", size: 48, motion: "Still" })
~~~

A mark name selects the exact design. Other strings select a consistent design for this catalog. Use the included TypeScript declarations and catalog.json to discover individual placements and available options.

## Testing

Run npm ci, then npm test with Node 20 or newer. The tests cover every shape and state and verify all standalone SVGs.

## Support Blinkkin

If you ship a Blinkkin character, [show me where it lives](https://x.com/akshittiwarii). A star helps other developers find the project.

[GitHub Sponsors](https://github.com/sponsors/AkshitTiwarii) · [Buy me a coffee](https://www.buymeacoffee.com/akshittiwarii)

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Doodlekit](https://doodlekit.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/blinkkin) or follow [@akshittiwarii](https://x.com/akshittiwarii).
