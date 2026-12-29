[![npm](https://img.shields.io/npm/v/keel-ceo?style=flat-square)](https://www.npmjs.com/package/keel-ceo) [![Weekly downloads](https://img.shields.io/npm/dw/keel-ceo?style=flat-square)](https://www.npmjs.com/package/keel-ceo) [![Bundle size](https://img.shields.io/bundlephobia/minzip/keel-ceo?style=flat-square)](https://bundlephobia.com/package/keel-ceo) [![Direct dependencies](https://img.shields.io/badge/dependencies-4-238636?style=flat-square)](https://www.npmjs.com/package/keel-ceo?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/keel/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/keel?style=flat-square)](https://github.com/AkshitTiwarii/keel/stargazers)

# Keel

Plan missions, track evidence and review agent work from your repository.

**[Explore Keel](https://keel.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install keel-ceo
```

```js
import { paths, loadMissions } from 'keel-ceo';
console.log(loadMissions(paths(process.cwd())));
```

Keel reads your code, git history, issues and notes and writes down what your company is, wants and has decided. That record is the **brain**, kept as plain markdown in `.company/`. From it, the **CEO** proposes the few missions worth doing next, each with evidence and a score. You approve the ones you want. Your own coding agent (Claude Code or Codex) does the agent work, each stage on its own git branch. A stage only counts as done when Keel has checked the proof itself.

It's free and MIT licensed. Keel makes no AI calls of its own and has no account or server. The thinking happens in the agent CLI you already pay for, and everything else stays on your machine.

## Quick start

You need Node 20+, git and either [Claude Code](https://claude.com/claude-code) or Codex on your PATH.

```sh
cd ~/code/your-product
npx keel-ceo init    # builds the brain, asks 5 questions, then the CEO proposes missions
npx keel-ceo ui      # Mission Control in your browser: approve, run, sign off
```

Or install it once with `npm i -g keel-ceo` and type `keel` instead of `npx keel-ceo` (that's how the rest of this page writes it). The package is `keel-ceo` because the npm name `keel` belongs to an unrelated project.

No install at all: add `https://keel.akshittiwari.cv/mcp` to Claude, Claude Code or Cursor as a custom connector and sign in with GitHub. Same notes, same tools; see [the Connect page](https://keel.akshittiwari.cv/connect).

`keel init --yes` skips the questions. Use `--no-ai` to write the brain from templates without calling your agent, and `--no-scan` to stop before the CEO proposes anything.

## How it works

```
observe ──> brain ──> CEO scan ──> you approve ──> agents run ──> proof checked ──> done
   ^                                                                                  │
   └──────────────── decisions, rejections and taste flow back into the brain ────────┘
```

1. **Observe.** Keel collects the README, manifests, docs, git history (who changed what, the hot files of the last 90 days), open issues and PRs (from GitHub's API, or `gh` when it's signed in), TODO/FIXME markers and anything in `.company/signals/`: notes you write (customer emails, call notes, feedback) and the summaries `keel observe` writes from GitHub and from exports you drop in. See [Connectors](#connectors).
2. **Brain.** Your agent turns that into short, factual markdown: `company.md`, `goals.md`, `product.md`, `people.md`, `taste.md` and `CONSTITUTION.md`. You can edit it like any other file, review it in PRs and see it change in `git log`.
3. **CEO scan.** The CEO reads the brain and the fresh evidence and proposes missions. Each one has a reason to do it now, citing evidence like `[issue:#12]` or `[code:src/x.js:3]`, a metric and stages. Keel scores each one as impact × confidence ÷ effort, boosts missions that serve your stated priorities, drops near-duplicates of anything already on the board (rejected missions included) and keeps the top few.
4. **You decide.** Only a person can approve a mission. Turning one down needs a reason. The reason goes into `taste.md` and into an outcome file in `.company/decisions/`, so the next scan learns from it. See [The learning loop](#the-learning-loop).
5. **Agents and people run it.** `keel mission run <id>` gives each ready agent stage its own git worktree and branch (`keel/<mission>/<stage>`). Then it runs your agent with only the context that stage needs and only the tools your constitution allows. Steps for a person wait for that person. See [Step types](#step-types).
6. **Proof, not claims.** See below.

## Proof, not claims

A stage lists the kinds of proof it needs. Keel checks each piece itself before it accepts "done":

| Proof | What Keel checks |
|---|---|
| `commit` | The commit exists and is newer than the mission |
| `test` | Keel re-runs the constitution's `test_command` itself. It never runs a command an agent or a page hands it. |
| `pr` | The PR exists (via `gh`) or its URL responds |
| `url` | The URL answers with a status below 400 |
| `file` | The file exists inside the project, and paths can't escape the folder |
| `metric` | Counts only when a person reports it |
| `note` | Counts only on a person step, written by that person, in at least a few words. An agent's note never counts. |

Stages that touch money, customers or production stop at **review** even with proof, until a person signs off. These are stages whose kind is listed in `require_signoff` (by default deploy, pricing, outreach, spend, delete and legal).

```sh
keel mission done currency s2 -e url=https://app.example.com/invoices/42
keel mission signoff currency s2
```

## A second opinion on agent work

Proof says the work happened. It doesn't say the work is any good. So after an agent stage has proof, a second agent run reads the stage's acceptance criteria, your `taste.md` and the actual diff, and grades it from 1 to 5 on correctness, usefulness and taste, criterion by criterion. The reviewer runs with every edit tool turned off.

- **pass**: the stage counts (or goes on to sign-off, if its kind needs one).
- **revise**: the author gets one more attempt, with the reviewer's fixes in its prompt. If the second attempt still isn't a pass, a person decides.
- **fail**: a person decides.

A "pass" with an unmet criterion or a score below 3 is treated as "revise", so the reviewer can't wave things through. The review shows up on the stage in Mission Control, in `keel mission show` and in the MCP tools. It costs one more agent run per stage. Turn it off with `review_agent_work: false` in the constitution.

## Step types

Missions don't have to be about code. Every step has one of three types, and each type has its own kind of proof:

| Type | Who does it | Proof Keel accepts |
|---|---|---|
| `agent-code` | Your coding agent changes the repo, on its own branch | `commit`, `test`, `pr` or `file` (default: `commit`) |
| `agent-write` | Your agent writes something that isn't code: launch copy, a changelog, an email draft, a research summary, survey questions | `file` and `commit` (default). The text lands in `.company/work/<mission>/`. |
| `person` | A named person: sending the email, calling the customer, approving copy, deploying | `url`, `metric` or `note` (default: any of them), from that person |

A good non-code mission pairs them: an agent drafts, a person sends, a number shows whether it worked. A writing step never sends or publishes anything, and if a writing step changes code anyway, it stops at **review** for a person to look. Agents can't finish person steps: their notes and metrics don't count.

```sh
keel mission done winback s2 -e note="Sent the email to the 40 people who left in March"
```

If the CEO doesn't give a step a type, Keel works it out: a human owner means `person`, writing kinds (content, research, launch, sales…) mean `agent-write`, and everything else is `agent-code`. Mission Control and `keel mission show` show each step's type. Approving and starting a mission is still something only a person can do.

## Connectors

Connectors bring in what the repo doesn't know: what customers ask for, why they leave, what they pay. Each one is read-only and writes a short summary into `.company/signals/`, never a raw dump. You can read the summary, review it in a pull request, and the CEO gets it in a few hundred tokens.

```sh
keel connectors          # what Keel can read, what's planned, and how to get data in today
keel observe             # run every ready connector
keel observe exports     # or just one
keel connect test        # call every connector whose keys are set, and say which ones work
```

| Connector | Status | What it reads |
|---|---|---|
| `github` | Works | Open and recently closed issues and open PRs, from GitHub's API (public repos need nothing; set `GITHUB_TOKEN` for private ones) or the GitHub CLI when it's signed in. Writes `signals/github.md`: what keeps coming up, the most discussed issues, labels, what's waited longest, PRs going stale. |
| `exports` | Works | Any CSV or JSON export you drop into `.company/signals/inbox/`: Stripe, analytics, support tickets, surveys, spreadsheets. Writes one `signals/<file>.md` per export with totals, ranges, top values and a guess at what the file is. |
| `stripe` | Works | Your subscriptions, live: MRR by plan and currency, new and cancelled in the last 30 days, and why people cancelled (Stripe's cancellation feedback). Set `STRIPE_API_KEY` to a **restricted** key with read access to Subscriptions only, not your secret key. Writes `signals/stripe.md`. |
| `analytics` | Works | PostHog or Plausible, live: visitors and users over 30 days, the week-on-week trend, top pages, sources and events. PostHog: `POSTHOG_API_KEY` (personal key), `POSTHOG_PROJECT_ID`, optional `POSTHOG_HOST`. Plausible: `PLAUSIBLE_API_KEY`, `PLAUSIBLE_SITE_ID`, optional `PLAUSIBLE_HOST`. Writes `signals/analytics.md`. |
| `slack` | Works | The last 7 days of the channels you name, with thread replies: which channels are busy, what keeps coming up, the busiest threads, questions nobody answered for a day, and the latest messages. Make a Slack app with the `channels:history`, `channels:read`, `groups:history`, `groups:read` and `users:read` scopes, invite it to each channel, and set `SLACK_BOT_TOKEN` and `SLACK_CHANNELS` (names or ids, comma-separated). Writes `signals/slack.md`. |
| `composio` | Works | Gmail, Google Calendar, Google Drive, Notion, Linear, HubSpot and Jira through [Composio](https://composio.dev), which handles each app's sign-in. Set `COMPOSIO_API_KEY` (and `COMPOSIO_USER_ID` if you don't want the default `keel`), then run `keel connect composio gmail` for each app and open the link it prints. Keel calls only a fixed list of read tools, one per app, and refuses anything that sends, creates, edits or deletes. Writes `signals/<app>.md`. |

Keel looks after your data:

- The inbox has its own `.gitignore`, so raw exports never get committed. Only the summaries do.
- The CEO never reads the inbox, only the summaries.
- Columns that look personal (email, name, phone, address, IP, card) are never copied. Emails, phone numbers and long digit runs in free text are blanked out.
- Connectors only read. Each one calls its own service with the key you set, and nothing else. Customer emails, names and ids from Stripe never reach the summary; page URLs lose their query strings.
- `keel observe` with no names skips connectors whose keys aren't set, so it never fails for a service you don't use.
- Slack and the Composio apps are different: Keel needs what people actually said, so their summaries quote messages, subjects and senders. They land in `.company/signals/`, which you commit, so keep that repo private and only connect the channels and inboxes the company's agents should know about.

## Telling people when they're needed

When something needs a person (a new suggestion to approve, a step that has proof and needs an OK, a person's own step that's now ready, or something stuck), Keel can say so on Slack or by email. It reads the mission board and sends only what it hasn't sent before, so it's safe to run as often as you like.

| Channel | Set |
|---|---|
| Slack | `SLACK_WEBHOOK_URL`: an [incoming webhook](https://api.slack.com/messaging/webhooks) for one channel |
| Email | `RESEND_API_KEY` ([resend.com](https://resend.com)), `KEEL_EMAIL_FROM` (a sender on a domain you verified there) and `KEEL_EMAIL_TO` (you) |
| Link | `KEEL_UI_URL`, optional: where your team opens Mission Control |

A person's own steps go to them if `people.md` has their address or Slack member id next to their name:

```md
- **Asha**: growth · asha@acme.com · <@U0123ABC>
```

Keel tells people after `keel scan`, `keel mission approve`, `keel mission run`, after jobs in Mission Control, and after MCP tools change the board. Run `keel notify` from cron or a scheduled GitHub Action to catch everything else, `keel notify --dry-run` to see what would go out, and `keel notify --test` to check a channel. Messages only point at work. Approving still happens in Mission Control or the CLI, by a person.

## The learning loop

Every mission that finishes or gets turned down leaves an outcome file in `.company/decisions/`, like `2026-12-05-rejected-ship-csv-export.md`, with the reason in your own words. When you know whether a finished mission actually moved its number, say so:

```sh
keel mission outcome csv-export --worked no --note "churn at tax time didn't move"
```

When Keel ranks new missions, it compares each one with those outcomes. The rule is plain arithmetic:

- If a mission looks like one you turned down, its score drops the most.
- If it looks like one that shipped but didn't help, its score drops a little less.
- If it looks like one that worked, its score goes up a little.

A near-copy of a rejected mission is dropped altogether. Each change to a score says which past mission caused it, under "What past missions taught" in the mission, and the CEO's briefing lists the latest lessons. Nothing is hidden in a model: the same files always give the same ranking, and you can edit or delete an outcome file to change what Keel learned.

With Autopilot on, Keel records the result itself when the metric's deadline passes (or some days after the mission finished): it refreshes your connectors and asks your agent whether the signals show the number moved. It only writes "worked" or "didn't" when the signals show the metric; otherwise the result stays yours to record.

## Autopilot

Autopilot runs the loop between your check-ins. It's off until you turn it on:

```sh
keel autopilot on                 # writes autopilot.enabled: true in CONSTITUTION.md
keel autopilot run --dry-run      # what it would do right now, changing nothing
keel autopilot run --every 60     # keep going, one cycle an hour, on a machine that stays on
keel autopilot action             # or: a GitHub Action that runs one cycle every night
keel autopilot                    # status: the rules, the last cycle, what it would start
```

### From the website

On your board at [keel.akshittiwari.cv/app](https://keel.akshittiwari.cv/app), the Autopilot panel walks you through it once:

1. Let the Keel app run workflows (GitHub asks you to accept the Actions and Workflows permissions).
2. Open the setup pull request and merge it. It adds one file, `.github/workflows/keel-autopilot.yml`. Keel never merges it for you.
3. Add a secret named `CLAUDE_CODE_OAUTH_TOKEN` (run `claude setup-token` to use your Claude subscription) or `ANTHROPIC_API_KEY`.

Then switch it on, run a cycle whenever you like, and read each run's result on the same panel. Only a signed-in person can do any of this; an agent connected over MCP can't switch Autopilot on or start a run.

### One cycle

1. Reads every connected source and refreshes the brain.
2. Checks finished missions whose number is due, and records whether they worked.
3. Scans for new missions when nothing is waiting and the last scan is old enough.
4. Starts each suggestion that clears every rule below, best first.
5. Runs every ready agent step on every running mission, with the usual proof checks and reviewer.
6. Tells people on Slack or email about the steps that are theirs.
7. Writes what it did to `.company/autopilot.md`.

It starts a mission on its own only when:
- Keel's own scan proposed it. A mission proposed by an agent over MCP, or drafted by a person, waits for a person.
- No stage is a `require_signoff` kind and the mission doesn't cross a red line.
- The score, confidence and effort clear the bars you set, and every agent step is a kind you allow.
- Fewer than `max_active_missions` are running, and it hasn't used up today's starts.

It never signs off a stage that needs a human, never merges, deploys, sends or spends. Its approvals are logged as "Approved by autopilot." in each mission, and they don't count as your taste. The rules live in the constitution:

```yaml
autopilot:
  enabled: false
  max_new_per_day: 1
  min_score: 2
  min_confidence: 3
  max_effort: 3
  allowed_kinds: [code, fix, test, docs, content, research, analysis, changelog, onboarding, ux, refactor]
  scan_every_hours: 24
  measure_after_days: 14
```

The GitHub Action (`.github/workflows/keel-autopilot.yml`) installs Keel and Claude Code, runs one cycle, opens a pull request for each step's branch and saves `.company/` back. If the repo keeps its notes on a `keel/notes` branch, as repos set up from the website do, it reads them from there and saves them there; otherwise it commits them to the branch it ran on. It needs a `CLAUDE_CODE_OAUTH_TOKEN` or `ANTHROPIC_API_KEY` secret, plus any connector keys you want it to read (`SLACK_BOT_TOKEN` and `SLACK_CHANNELS`, `COMPOSIO_API_KEY`, `STRIPE_API_KEY` and the rest). Mission Control shows Autopilot on its Rules page, with a switch and a button to run one cycle now.

## Connect your agents

Every agent you use can read the same brain over MCP:

```sh
keel connect claude --write    # writes .mcp.json for Claude Code
keel connect cursor --write    # writes .cursor/mcp.json
keel connect codex             # prints the config.toml block
keel connect desktop           # prints the Claude Desktop snippet
```

There are ten tools: `get_context`, `search_brain`, `ceo_brief`, `propose_mission`, `list_missions`, `get_mission`, `update_stage`, `record_decision`, `record_taste` and `list_connectors`. `get_context` returns the smallest useful slice of the brain for a topic within a token budget (about 1–2k tokens), not the whole thing. Approving a mission is deliberately *not* a tool.

### Claude Code plugin

`plugin/` adds `/ceo` (run a scan), `/mission` (work on a mission with proof) and `/brain` (ask or update the brain), plus a skill that tells Claude when to reach for the brain.

```sh
claude --plugin-dir /path/to/keel/plugin
```

## Commands

| Command | What it does |
|---|---|
| `keel init` | Build the brain, then let the CEO propose missions |
| `keel scan [--count 3]` | Propose new missions from fresh evidence |
| `keel missions` | List missions |
| `keel mission show / approve / reject -r "why" / run / done / signoff` | Work a mission through (`done` takes proof, like `-e url=…` or `-e note="what I did"`) |
| `keel context <topic>` | Print exactly what an agent would receive for a topic |
| `keel search <query>` | Search the brain |
| `keel connectors` | List the data sources Keel can read, which ones have their keys set, and how to set them |
| `keel observe [github exports stripe analytics slack composio]` | Read those sources and write short summaries into `.company/signals/` |
| `keel connect composio <app>` | Sign in to an app through Composio (gmail, notion, linear, hubspot, googlecalendar, googledrive, jira, slack) |
| `keel connect test` | Call every connector whose keys are set and show which ones work, and why not |
| `keel notify [--dry-run] [--test]` | Tell people on Slack or email about anything waiting on them |
| `keel mission outcome <id> --worked yes|no --note "…"` | Say whether a finished mission moved its number |
| `keel decide "<title>"` | Record a decision in `.company/decisions/` |
| `keel taste "<preference>"` | Teach the CEO a preference |
| `keel autopilot [on / off / run / action]` | Let Keel run the loop on its own, within the rules in the constitution |
| `keel status` | One screen: brain, agent, missions |
| `keel telemetry [on / off / status]` | Anonymous usage counts, off unless you turn them on |
| `keel ui` | Mission Control on `127.0.0.1` |
| `keel mcp` | Run the MCP server on stdio |

## The constitution

`.company/CONSTITUTION.md` is the CEO's rulebook, and you can edit it. The front matter sets the limits:

```yaml
max_active_missions: 3        # approvals beyond this are refused
max_parallel_agents: 2
stage_timeout_minutes: 30
max_attempts_per_stage: 2
proposals_per_scan: 3
require_signoff: [deploy, pricing, outreach, spend, delete, legal]
review_agent_work: true       # a second agent grades each agent stage before it counts
test_command: npm test        # the only command Keel will run as proof
approvers: [asha, sam]        # GitHub logins who may approve, turn down and sign off; empty means anyone with write access
agent:
  runner: auto                # claude, codex, print or auto
  allowed_tools: [...]        # passed to the agent; scans run read-only
```

The body holds your north star, priorities, red lines and what always needs a human. The CEO reads it on every scan, and missions that clash with a red line are flagged for sign-off.

## Safety

- Mission Control binds to `127.0.0.1` only. Every API call needs a per-session token, and the Host header is checked, so another website can't drive it.
- Agents work in separate worktrees, never on your checked-out branch.
- Scans run your agent with write tools disabled.
- Autopilot is off by default, starts only what clears the constitution's rules, and never starts a mission that came in over MCP.
- Keel sends nothing unless you set a key for it or say yes to usage counts: connectors read from the service you name, and notifications go to the Slack webhook or email you set. Your agent CLI talks to its own provider, as it always does.
- With `approvers:` set, only those people can approve or turn down missions and sign off steps on the website, or switch Autopilot. Everyone else can still finish their own steps.

## Usage counts

Keel can tell its maker which parts get used. It's off unless you say yes: `keel init` asks once, `keel telemetry on` or `off` changes it, and `DO_NOT_TRACK=1` or `KEEL_TELEMETRY=0` always wins.

When it's on, Keel sends one small report a day to `keel.akshittiwari.cv/api/t`: a random install id, Keel's version, the OS and Node version, how many times each command ran, which connectors are set up (their names, like `slack`), how many missions are in each state, the kinds of their steps (code, docs, research…), whether Autopilot is on, and how many agent steps ran and passed. Never titles, text, file or repo names, logins, emails, keys or anything a connector read. The server keeps only daily totals, no IP and no raw reports. `keel telemetry status` says where the settings live: a small JSON file holding the id and the counts not sent yet.

The hosted website counts button presses (approvals, Autopilot runs) and MCP tool calls the same way: totals per day, with no login or repo attached.

## Where things live

```
.company/            the brain: commit this
  company.md goals.md product.md people.md taste.md CONSTITUTION.md
  decisions/         your decisions, plus one outcome file per finished or rejected mission
  missions/  work/   missions, and what writing steps produce
  signals/           notes and connector summaries
    inbox/           raw exports you drop in: gitignored, never committed
.keel/               cache, logs and the compiled index: gitignored
../.keel-worktrees/  one worktree per running agent stage
```

## What Keel does today

This is version 0.2.

**Works, and tested end to end with Claude Code on Windows:**
- init, scan, approve
- an agent stage with a commit and a test checked by Keel
- the proof gate on human stages

**Works, with automated tests but not yet tried on a real company:**
- writing steps and person steps
- the reviewer (revise, retry, hand to a person)
- the GitHub and export connectors
- Slack and email notifications
- the learning loop
- the Stripe, analytics, Slack and Composio connectors (tested against recorded API shapes, not yet against live accounts; `keel connect test` tells you whether yours work)
- approvers, the company view and the Autopilot panel on the website (tested against a local stand-in for GitHub)
- Autopilot: one real cycle with Claude Code on a demo company (it held every suggestion that broke a rule, ran the ready steps, and logged it all); the GitHub Action is written but not yet run on GitHub, from the CLI or from the website

**Not done yet:**
- The Codex runner is written but not yet tested against a real Codex install.
- Metric proof on a step is whatever a person reports. Autopilot can judge a finished mission's result from connector signals, but only for metrics those signals contain.
- Autopilot needs your repo's GitHub Actions and a Claude secret there. Keel doesn't run agents on its own servers.
- Composio's read tools for HubSpot and Google Calendar are called with the arguments their docs give; if Composio changes them, `keel connect test` shows the error.
- Learning compares the words of missions, not their meaning. Two missions about the same thing in different words won't be matched.

## License

MIT

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Doodlekit](https://doodlekit.akshittiwari.cv)  
[Chartcoal](https://chartcoal.akshittiwari.cv) · [Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv)  
[Lunetta](https://lunetta.akshittiwari.cv) · [Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/keel) or follow [@akshittiwarii](https://x.com/akshittiwarii).
