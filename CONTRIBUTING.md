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

## Maintain npm releases

The [npm workflow](.github/workflows/npm.yml) checks at minute 43 of each hour. To refresh sooner use **Actions → Sync published npm packages → Run workflow**. GitHub scheduling and npm search indexing can delay discovery. No publishing credential is needed.

The sync discovers public packages maintained by the npm account `akshittiwari` and rechecks known names even when search lags. It follows the latest tag and records other tags separately. New versions must pass npm SHA-512 integrity and manifest checks. Only documentation, the license and the manifest are copied. The original distribution is linked. An unavailable package, ownership change or checksum mismatch stops publication for review.

With Python 3.11+, run `python scripts/sync-npm.py` followed by `python scripts/sync-npm.py --check`. Commit the generated `npm/`, `npm.json` and `docs/NPM.md` together. Add curated gallery examples and update their locked versions separately after testing.

## Maintain the animation directory

Publish the preview page, registry item and its entry in [registry.json](https://akshittiwari.cv/registry.json). The [workflow](../.github/workflows/animations.yml) checks at minute 23 of each hour. GitHub can delay scheduled jobs. Use **Actions → Sync website animations → Run workflow** to check sooner. No portfolio credentials are required.

Run `node scripts/sync-animations.mjs` locally to add new entries. It saves the original JSON bytes, builds the directory, and writes each record’s install command and agent instructions. Check the result with `node scripts/sync-animations.mjs --check`. The workflow never executes downloaded code. Existing records survive removal from the site.

Use `node scripts/sync-animations.mjs --audit` to compare existing snapshots with the live source. Review changed files and metadata before replacing a snapshot and its digest. Run the offline check again. The live install command always targets the website’s current release.

## Verify the change

For a documentation-only edit, preview the Markdown and run `node scripts/catalog.mjs <project-id>` with the actual ID. For a gallery, dependency or setup change, use Node.js 22+ in a fresh checkout.

```sh
npm run setup
npm run check
npm run demo
```

Open http://127.0.0.1:4173/ at desktop and phone widths. Confirm the gallery loads, the affected example works and no network session starts without a click. Stop the server with Ctrl+C.

In your pull request, explain the change, list what you tested and include a screenshot for visual changes. Keep generated modules, installed packages and secrets out of the commit.
