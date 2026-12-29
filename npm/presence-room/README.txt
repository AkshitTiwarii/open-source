[![npm](https://img.shields.io/npm/v/presence-room?style=flat-square)](https://www.npmjs.com/package/presence-room) [![Weekly downloads](https://img.shields.io/npm/dw/presence-room?style=flat-square)](https://www.npmjs.com/package/presence-room) [![Bundle size](https://img.shields.io/bundlephobia/minzip/presence-room?style=flat-square)](https://bundlephobia.com/package/presence-room) [![Direct dependencies](https://img.shields.io/badge/dependencies-0-238636?style=flat-square)](https://www.npmjs.com/package/presence-room?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/presence-room/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/presence-room?style=flat-square)](https://github.com/AkshitTiwarii/presence-room/stargazers)

# Presence Room

Add shared cursors, chat and drawing to a page.

**[Try the live playground](https://presence.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install presence-room
```

```js
import { presence } from 'presence-room';
const disconnect = presence({ room: 'launch', chat: true });
// Call disconnect() when the page unmounts.
```

Make your site multiplayer. Visitors can point to a feature, sketch together, applaud a launch and ask short questions on the page.

[Live demo](https://presence-room-live.vercel.app) · [Docs](https://presence-room-live.vercel.app/#docs) · [Playground](https://presence-room-live.vercel.app/play)

## One command for HTML

Run in the folder containing your HTML with Node 22 or newer.

    npx presence-room@0.2.0 index.html

This inserts a module script and copies presence-room.mjs beside your HTML. Deploy **both files** using your regular hosting. The hosted relay connects visitors automatically. There is no local process to keep running. If the exact 0.1.0 snippet is present, the installer upgrades it and backs up the old module.

## React and bundlers

    npm install presence-room

    import { useEffect } from 'react'
    import { presence } from 'presence-room'

    export function LiveRoom() {
      useEffect(() => presence({
        room: 'launch',
        position: 'right',
        accent: '#963e1d',
        trails: true,
        pen: true,
        chat: false,
        reactions: true,
        onCount: (browsers, tabs) => console.log(browsers, tabs)
      }), [])
      return null
    }

Call presence() once in the browser after the document body exists. Call the returned cleanup function when unmounting. Remount on route changes. You can pass an avatar callback such as `avatar: ({color}) => '/avatars/' + color + '.svg'` with your six local Blinkkin SVGs.

## Rooms and privacy

Rooms are scoped by website origin. The default room is derived from the URL pathname. Query strings and fragments are ignored. Use an explicit room of up to 64 letters, numbers, underscores or hyphens to join pages on the same origin. Do not put secrets in a room name. No signup or server configuration is required. CSP must allow connections to wss://presence-room-live.vercel.app and your module script.

The relay processes the site origin, room key, a random per-room browser ID from local storage, normalized pointer coordinates, drawings, messages and reactions. Counts measure connected browser IDs and tabs, not people. Different profiles and devices count separately. If storage is blocked, each connection may receive its own ID. A dropped connection can take about a minute to expire.

Only enable this on public pages with visitor notice and appropriate consent. Visitors can stop sharing their cursor in Preferences. Standard cursor events skip form fields and elements marked data-presence-private. Drawing covers the entire page. Messages are visible for six seconds. Up to 100 strokes can be retained for 30 minutes after drawing stops. Page layouts can differ, so positions are approximate across breakpoints.

## Preview limits

Shared best-effort relay with service quotas and a 200-connection room cap. No authentication, moderation or uptime guarantee. Room names and UI options do not enforce access restrictions. Avoid sensitive content. Remove the data-presence-room script and generated module to uninstall.

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Doodlekit](https://doodlekit.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/presence-room) or follow [@akshittiwarii](https://x.com/akshittiwarii).
