# Contributing to the collection

Thanks for helping developers find the right library. This repository covers the project index, agent instructions, browser gallery and setup scripts. No account or sponsorship is needed to run the examples.

## Where to send a change

- **Broken link, outdated install command or gallery issue** — open an issue or pull request here. Include the project, the current behavior, the expected result and a public link that verifies the fix.
- **Bug in a library or tool** — follow its Source Repo link in [README.md](README.md). Include the package version, runtime, minimal reproduction and error output.
- **Unavailable source** — share a working public project or release link. Never post private code, credentials, access links or nonpublic logs. Follow the project’s security policy for vulnerabilities.

## Update an entry

1. Create a branch in your fork. No installation is needed for text edits.
2. Edit [catalog.json](catalog.json). Keep IDs unique and stable. Use `web`, `agents` or `systems` for the group. Use the exact npm name and version or `null` for the npm field when no package is listed.
3. Check live and source URLs without signing in. Confirm the owner. Mark a repository `public` only if its source is accessible. Otherwise use `private` and provide a working alternative.
4. Update the matching [README](README.md) row and [llms.txt](llms.txt) entry. Keep the one-prompt setup in sync with [SETUP-PROMPT.md](SETUP-PROMPT.md). Check whether the description or counts changed.
5. For web dependency changes, update the pinned version in `package.json`, refresh the lock with `npm install --package-lock-only --ignore-scripts` and update the browser example. Review any additional dependencies. For Pocket Worlds, verify the upstream commit and the raw bytes of each module before changing its checksum.

## Maintain the animation directory

Check the [live gallery](https://akshittiwari.cv/animations) against [animations.json](animations.json). For a new or changed effect, open its page and inspect its registry JSON. Review every file, target, dependency and prop before recording the SHA-256 of the response bytes. Update [the directory](docs/ANIMATIONS.md), the catalog and any displayed totals together. Keep the actual registry target paths even if the portfolio imports its components from a different directory.

Run `node scripts/animation.mjs show <slug>` to inspect the metadata and `node scripts/animation.mjs source <slug>` to verify the live source. Installation belongs in a separate test app.

## Verify the change

For a documentation-only edit, preview the Markdown and run `node scripts/catalog.mjs <project-id>` with the actual ID. For a gallery, dependency or setup change, use Node.js 22+ in a fresh checkout.

```sh
npm run setup
npm run check
npm run demo
```

Open http://127.0.0.1:4173/ at desktop and phone widths. Confirm the gallery loads, the affected example works and no network session starts without a click. Stop the server with Ctrl+C.

In your pull request, explain the change, list what you tested and include a screenshot for visual changes. Keep generated modules, installed packages and secrets out of the commit.
