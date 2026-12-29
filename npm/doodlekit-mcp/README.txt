[![npm](https://img.shields.io/npm/v/doodlekit-mcp?style=flat-square)](https://www.npmjs.com/package/doodlekit-mcp) [![Weekly downloads](https://img.shields.io/npm/dw/doodlekit-mcp?style=flat-square)](https://www.npmjs.com/package/doodlekit-mcp) [![Bundle size](https://img.shields.io/bundlephobia/minzip/doodlekit-mcp?style=flat-square)](https://bundlephobia.com/package/doodlekit-mcp) [![Direct dependencies](https://img.shields.io/badge/dependencies-4-238636?style=flat-square)](https://www.npmjs.com/package/doodlekit-mcp?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/doodlekit?style=flat-square)](https://github.com/AkshitTiwarii/doodlekit/stargazers)

# doodlekit-mcp

Give AI apps an MCP server for finding and rendering stickers.

**[Try the Doodlekit playground](https://doodlekit.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install doodlekit-mcp
```

```sh
npx doodlekit-mcp
```

An [MCP](https://modelcontextprotocol.io) server for [Doodlekit](https://github.com/AkshitTiwarii/doodlekit/tree/main/packages/core), the open-source library of
hand-drawn SVG stickers. With it, any AI app can find a sticker for a moment ("empty cart",
"payment failed", "celebrate launch"), draw it in crayon, ink, marker or pencil, recolour it,
animate it, export Lottie, and get ready-to-paste code for HTML, React, Vue, Svelte, a web
component or the CLI.

- **Two transports.** Streamable HTTP at `/mcp` (MCP 2025-11-25) for remote use, and stdio
  for local apps.
- **Zero-setup sign-in.** OAuth 2.1 with PKCE, discovery metadata, Dynamic Client Registration and
  Client ID Metadata Documents. The consent page needs no account ("Continue free").
- **In-chat sticker board.** Search, render and suggest results open an interactive board
  (MCP Apps) with a pen switch, recolouring and a Copy SVG button. Hosts that don't support MCP
  Apps still get the plain text and `structuredContent`.
- **Read-only.** Every tool only reads the library. Nothing is stored about you, and nothing
  costs money.

The data is read from the `@akshittiwari/doodlekit` package at startup, so new stickers and packs show up
without code changes.

## Quick start

```bash
# stdio, for local AI apps (this is the default)
npx -y doodlekit-mcp

# Streamable HTTP with OAuth on http://localhost:8787/mcp
npx -y doodlekit-mcp --http

# HTTP without auth (open use, local experiments)
DOODLEKIT_AUTH=off npx -y doodlekit-mcp --http
```

Inside this repository: `node packages/mcp/bin/doodlekit-mcp.js --http`.

## Connecting from AI apps

The hosted server is `https://doodlekit.akshittiwari.cv/mcp`. It needs a free Doodlekit
account, and with it the AI app can also use the **premium pack**. The app handles sign-in on
its own: it finds the sign-in through the server's metadata, registers itself, and opens the
Doodlekit consent page in your browser. Sign in with GitHub or Google, choose **Approve**, then
return to the app. For your own `--http` server use `http://localhost:8787/mcp` instead.

**Claude Desktop.** Remote: *Settings → Connectors → Add custom connector*, URL
`https://doodlekit.akshittiwari.cv/mcp`. Local (stdio), in `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "doodlekit": { "command": "npx", "args": ["-y", "doodlekit-mcp"] }
  }
}
```

**Cursor**: `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "doodlekit": { "url": "https://doodlekit.akshittiwari.cv/mcp" },
    "doodlekit-local": { "command": "npx", "args": ["-y", "doodlekit-mcp"] }
  }
}
```

**VS Code**: `.vscode/mcp.json`:

```json
{
  "servers": {
    "doodlekit": { "type": "http", "url": "https://doodlekit.akshittiwari.cv/mcp" },
    "doodlekit-local": { "type": "stdio", "command": "npx", "args": ["-y", "doodlekit-mcp"] }
  }
}
```

**Windsurf**: `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "doodlekit": { "serverUrl": "https://doodlekit.akshittiwari.cv/mcp" },
    "doodlekit-local": { "command": "npx", "args": ["-y", "doodlekit-mcp"] }
  }
}
```

Any other MCP client works the same way: give it the remote URL, or the command
`npx -y doodlekit-mcp` for stdio. Stdio needs no sign-in and serves the open library only.

### The hosted server (serverless, Supabase sign-in)

The hosted URL is not `--http`: it is `src/remote.js`, run as serverless functions next to the
website. It is stateless and keeps no tokens or accounts of its own:

- **Supabase Auth's OAuth 2.1 server** is the authorization server. `/.well-known/oauth-protected-resource`
  (RFC 9728) points clients at `https://<project>.supabase.co/auth/v1`, which handles client
  registration, sign-in and tokens. Its consent step is the site's `/oauth/consent` page.
- `/mcp` accepts a request only with a bearer token that Supabase confirms (`GET /auth/v1/user`).
  Without one it answers `401` with `WWW-Authenticate: Bearer resource_metadata="…"`.
- With a good token it fetches the premium pack from the private Storage bucket **with that
  same token**, checks every field, and adds it to the open library for that connection:
  premium stickers are searched, suggested, rendered and exported by id like the others
  (`doodlekit_get_usage` has no npm import for them). If the pack cannot be fetched, the open
  library is served and the instructions and `doodlekit_about` say so.
- Settings come from the environment: `VITE_SUPABASE_PUBLISHABLE_KEY` (or
  `SUPABASE_PUBLISHABLE_KEY`; without it `/mcp` answers `503`), `VITE_SUPABASE_URL` (or
  `SUPABASE_URL`, default the Doodlekit project), `DOODLEKIT_PUBLIC_URL` (optional; otherwise the
  request's host), `DOODLEKIT_PREMIUM_BUCKET` / `DOODLEKIT_PREMIUM_OBJECT`.

`import { createRemoteHandlers } from 'doodlekit-mcp/remote'` gives the same `(req, res)`
handlers for another Node host.

## Tools

All tools are read-only (`readOnlyHint: true`, `destructiveHint: false`, `openWorldHint: false`).
Each one has a strict JSON Schema (descriptions, enums and examples on every field, and no unknown
fields allowed) and an output schema.

| Tool | What it does |
| --- | --- |
| `doodlekit_about` | Call this first. Returns the version, sticker count, categories with counts, packs, pens, motions, colour slots and typical workflows. Very cheap. |
| `doodlekit_search_stickers` | Searches by keyword, category or pack (`query`, `category`, `pack`, `limit`, `cursor`). Returns ids, names, tags and categories, plus `nextCursor`. Opens the sticker board. |
| `doodlekit_get_sticker` | Returns one id's full details: tags, suggested motion, colour slots used, import path, static SVG paths and related ids. |
| `doodlekit_render_sticker` | Returns SVG for one id. Options: `pen`, `colors`, `size`, `rotate`, `flip`, `seed`, `draw`, `duration`, `boil`, `idle`, `cut`, `shadow` and `vars`. `png: true` adds a PNG image block (rendered with resvg). Opens the sticker board. |
| `doodlekit_suggest_stickers` | Takes a UI moment or mood in plain words and returns ranked ids, each with a reason. Opens the sticker board. |
| `doodlekit_export_lottie` | Returns one id as Lottie JSON, with draw-on, an idle loop and colours. |
| `doodlekit_get_usage` | Returns the install command and code for one id in `html`, `react`, `vue`, `svelte`, `web-component` or `cli`. |
| `doodlekit_random_sticker` | Returns one or more random stickers, optionally from a category or pack. With `seed`, the pick is repeatable. |

Errors are plain statements that help with the next step. For example:
`No sticker has the id "rokcet". Closest ids: rocket.` and
`pen must be one of: crayon, ink, marker, pencil; got "crayn".`

The server's `instructions` field tells the model to start with `doodlekit_about`. It also lists
the typical workflows (suggest → render → usage, search → details, Lottie export) and the rules:
use ids from results, and don't invent ids.

### In-chat UI (MCP Apps)

`doodlekit_search_stickers`, `doodlekit_render_sticker` and `doodlekit_suggest_stickers` declare
`_meta.ui.resourceUri = "ui://doodlekit/sticker-board.html"`. For older hosts, they also declare
the flat `"ui/resourceUri"` key. The resource is served as `text/html;profile=mcp-app` with
`_meta.ui.csp` (no external domains), `prefersBorder` and a `clipboardWrite` permission request.
It is one self-contained HTML file with no network access. Doodlekit's real renderer is inlined
at startup, so switching pens and recolouring happen in the board itself.

- The board talks to the host with JSON-RPC over `postMessage`. It sends `ui/initialize` and
  then `ui/notifications/initialized`. It listens for `ui/notifications/tool-result`,
  `tool-input` and `host-context-changed` (for the light/dark theme). It reports its height
  with `ui/notifications/size-changed`.
- Sticker drawings for the board travel in the tool result's `_meta["dev.doodlekit/widget"]`,
  which hosts keep away from the model. If a host drops `_meta`, the board instead calls
  `doodlekit_render_sticker` through `tools/call`.
- Without clipboard access, Copy SVG selects the SVG text so it can be copied by hand.

## How sign-in works (HTTP)

1. The client calls `POST /mcp` without a token. The server answers `401` with
   `WWW-Authenticate: Bearer resource_metadata=".../.well-known/oauth-protected-resource/mcp"`.
2. The client reads the Protected Resource Metadata (RFC 9728). That points to this server as
   the authorization server. The client then reads `/.well-known/oauth-authorization-server`
   (RFC 8414). `/.well-known/openid-configuration` serves the same document.
3. The client identifies itself in one of two ways:
   - Dynamic Client Registration: `POST /register` (RFC 7591).
   - A **Client ID Metadata Document**: an `https://…` URL used as its `client_id`. The server
     fetches it over https only, with no redirects, a 5 s timeout and a 64 KB limit, and
     refuses private and loopback addresses at connect time.
4. The browser opens `/authorize` (PKCE S256 required, `resource` checked against `/mcp`). The
   consent page shows the app's name and what it will be able to do. Choosing **Allow**
   ("Continue free") or **Cancel** returns the user to the app through the success screen.
   Redirect URIs must match exactly. The form is protected by a per-request CSRF token,
   a cookie and an Origin check.
5. `POST /token` exchanges the code for a 1-hour access token and a 30-day refresh token.
   Refresh tokens rotate, and reusing one revokes the whole grant. Reusing a code revokes the
   tokens issued from it. `POST /revoke` follows RFC 7009.

**Identity providers** are pluggable (`src/auth/providers.js`). The default needs no account.
GitHub and Google are wired through `DOODLEKIT_GITHUB_CLIENT_ID`/`_SECRET` and
`DOODLEKIT_GOOGLE_CLIENT_ID`/`_SECRET`. They stay hidden unless both values are set. The callback
URL to register with each provider is `<public URL>/auth/callback/github` or
`<public URL>/auth/callback/google`.

**Storage** goes through an async interface (`src/auth/store.js`). The default keeps everything
in memory, so tokens are lost on restart and clients simply sign in again. A Redis or SQL store
can implement the same methods. Only SHA-256 hashes of codes and tokens are stored.

**Premium packs.** The server reads the `@akshittiwari/doodlekit` package, which holds the open library only.
The premium pack on the site sits behind a free sign-in there and is never served here. The
place where URL-mode elicitation would ask for sign-in during a tool call is marked in
`src/mcp.js`.

## Configuration

| Variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `8787` | HTTP port (`--port` overrides it) |
| `HOST` | `127.0.0.1` | Bind address (`0.0.0.0` in Docker; `--host` overrides it) |
| `DOODLEKIT_PUBLIC_URL` | `http://localhost:<port>` | The public base URL, used as the OAuth issuer and resource. **Set it in production**, e.g. `https://mcp.example.com` |
| `DOODLEKIT_AUTH` | `on` | `off` serves `/mcp` openly and turns off the OAuth endpoints |
| `DOODLEKIT_ACCESS_TOKEN_TTL` | `3600` | Access token lifetime in seconds |
| `DOODLEKIT_REFRESH_TOKEN_TTL` | `2592000` | Refresh token lifetime in seconds (30 days) |
| `DOODLEKIT_CIMD` | `on` | Accept Client ID Metadata Documents |
| `DOODLEKIT_CORS_ORIGINS` | `*` | Comma-separated allowed browser origins. Other origins are refused at `/mcp` |
| `DOODLEKIT_ALLOWED_HOSTS` | loopback names when bound to loopback | Comma-separated `Host` names to serve (protects against DNS rebinding) |
| `DOODLEKIT_RATE_LIMIT` | `120` | Requests per minute per client (per IP without a token) |
| `DOODLEKIT_AUTH_RATE_LIMIT` | `30` | Requests per minute per IP on `/register`, `/authorize`, `/token` and `/revoke` |
| `DOODLEKIT_TRUST_PROXY` | `off` | Take the client IP from `X-Forwarded-For` (only behind your own proxy) |
| `DOODLEKIT_LOG_LEVEL` | `info` (`warn` for stdio) | `debug`, `info`, `warn`, `error` or `silent` |
| `DOODLEKIT_MAX_BODY_BYTES` | `1048576` | Largest accepted `/mcp` body |
| `DOODLEKIT_GITHUB_CLIENT_ID` / `_SECRET` | unset | Turns on "Allow and continue with GitHub" |
| `DOODLEKIT_GOOGLE_CLIENT_ID` / `_SECRET` | unset | Turns on "Allow and continue with Google" |

Logs are JSON lines on stderr. Credential-like fields are redacted, and query strings are never
logged. `GET /healthz` returns `{ "status": "ok", ... }`.

## Docker

Build from the repository root, because the server uses the `@akshittiwari/doodlekit` workspace package:

```bash
docker build -f packages/mcp/Dockerfile -t doodlekit-mcp .
docker run --rm -p 8787:8787 -e DOODLEKIT_PUBLIC_URL=https://mcp.example.com doodlekit-mcp
```

The image runs as a non-root user, listens on `0.0.0.0:8787` and has a health check. Put it
behind TLS, and set `DOODLEKIT_TRUST_PROXY=on` when the proxy sets `X-Forwarded-For`.

## Testing checklist

- [ ] `npm test -w doodlekit-mcp`, or `npm test` at the root. Covers the metadata, 401s,
      registration, the consent flow with PKCE, refresh rotation, revocation, metadata-document
      clients, every tool over Streamable HTTP, the widget resource, `DOODLEKIT_AUTH=off` and stdio.
- [ ] **MCP Inspector**, stdio: `npx @modelcontextprotocol/inspector npx -y doodlekit-mcp`
      (in this repo: `npx @modelcontextprotocol/inspector node packages/mcp/bin/doodlekit-mcp.js`).
- [ ] **MCP Inspector**, HTTP: start `doodlekit-mcp --http`, run
      `npx @modelcontextprotocol/inspector`, choose *Streamable HTTP* and
      `http://localhost:8787/mcp`, then *Open Auth Settings → Quick OAuth Flow*. The consent page
      opens. Choose Allow, then list tools and call `doodlekit_about`.
- [ ] curl:

```bash
curl -s localhost:8787/healthz
curl -si -X POST localhost:8787/mcp -H 'content-type: application/json' -d '{}' | grep -i www-authenticate
curl -s localhost:8787/.well-known/oauth-protected-resource/mcp
curl -s localhost:8787/.well-known/oauth-authorization-server
curl -s -X POST localhost:8787/register -H 'content-type: application/json' \
  -d '{"client_name":"curl","redirect_uris":["http://localhost:7777/callback"],"token_endpoint_auth_method":"none"}'

# With DOODLEKIT_AUTH=off:
curl -s -X POST localhost:8787/mcp -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"doodlekit_suggest_stickers","arguments":{"moment":"empty cart"}}}'
```

- [ ] In an MCP Apps host, call `doodlekit_suggest_stickers` with "empty cart". Check that the
      board shows the stickers, that switching to ink redraws them, that a primary colour
      recolours them, and that Copy SVG copies.

## License

Code: MIT. Sticker art: CC0. By the Doodlekit contributors.

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/doodlekit) or follow [@akshittiwarii](https://x.com/akshittiwarii).
