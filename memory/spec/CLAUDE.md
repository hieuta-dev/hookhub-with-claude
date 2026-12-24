# HookHub: MVP Spec

## 1. Overview

HookHub is a website for discovering open source Claude Code hooks. Visitors see a grid of hooks and click through to the GitHub repo of any that interest them.

**Background.** [Hooks](https://code.claude.com/docs/en/hooks) are user-defined handlers that Claude Code runs automatically at points in its lifecycle, such as before a tool call (`PreToolUse`), after one (`PostToolUse`) or when Claude finishes responding (`Stop`). People use them to block dangerous commands, enforce tests, send notifications and more. They are scattered across GitHub, and the `claude-code-hooks` topic mixes them with courses, lists and general agent tools. HookHub's value is the curation.

## 2. Scope

**In:** one page (`/`) showing every listed hook in a responsive grid. Each hook has a name, category, description and repo link.

**Out:** search, filters, sorting, detail pages, accounts, submissions, ratings, star counts, install instructions, a database, and automatic discovery.

## 3. Data

### Where each field comes from

| Field | Source |
| --- | --- |
| Repo (`owner/name`) | Curated list |
| Name | Curated list, because repo names repeat (several are `claude-code-hooks`) |
| Category | Curated list, because GitHub has no such field |
| Description | GitHub `description`; the curated fallback is used if it is empty or the request fails |
| Repo link | GitHub `html_url`; falls back to `https://github.com/{repo}` |

### Types

```ts
type HookEntry = {          // curated, in data/hooks.ts
  repo: `${string}/${string}`;
  name: string;
  category: Category;
  fallbackDescription: string;
};

type Hook = {               // what the UI receives
  repo: string;
  name: string;
  category: Category;
  description: string;
  url: string;
};
```

### Categories

`Category` is a fixed union, and each hook has exactly one: Safety & Security, Code Quality, Context & Memory, Notifications, Workflow, Fun, SDKs, Collections.

### Listing rules

A repo can be listed if it is public, not archived, has a recognised open source licence, and has Claude Code hooks as a main feature. A listing is not a security review.

### Starting list

On 2026-12-24 all 16 were public, not archived, and had a licence GitHub recognises.

| Name | Repo | Category |
| --- | --- | --- |
| Sensitive Canary | `coo-quack/sensitive-canary` | Safety & Security |
| Lasso Claude Hooks | `lasso-security/claude-hooks` | Safety & Security |
| Claude Guardrails | `dwarvesf/claude-guardrails` | Safety & Security |
| Claude Code Guardrails | `wangbooth/Claude-Code-Guardrails` | Safety & Security |
| TDD Guard | `nizos/tdd-guard` | Code Quality |
| Continuous Claude | `parcadei/Continuous-Claude-v3` | Context & Memory |
| Voice Hooks | `shanraisshan/claude-code-hooks` | Notifications |
| CC Notifier | `trentmcnitt/cc-notifier` | Notifications |
| Model Router | `tzachbon/claude-model-router-hook` | Workflow |
| Claude Organizer | `ramakay/claude-organizer` | Workflow |
| Add Reasoning to PRs | `backthread/add-reasoning-to-prs` | Workflow |
| Workout Gate | `BotchetDig/workout-gate` | Fun |
| Claude RPC | `rar-file/claude-rpc` | Fun |
| cchooks (Python) | `GowayLee/cchooks` | SDKs |
| cc-hooks-ts (TypeScript) | `sushichan044/cc-hooks-ts` | SDKs |
| Claude Code Hooks Marketplace | `karanb192/claude-code-hooks` | Collections |

Left out for now: `disler/claude-code-hooks-mastery` and `disler/claude-code-hooks-multi-agent-observability`. Both are popular, but GitHub detects no licence.

## 4. Main page

- **Header:** "HookHub" and a one-line tagline.
- **Grid:** 1 column on phones, 2 from `sm`, 3 from `lg`, with equal-height cards in a row.
- **Card:** name (heading), category (small label), description (cut at 3 lines) and a "View on GitHub" link that opens in a new tab with `rel="noopener noreferrer"`.
- **Order:** the order of the curated list.
- **Footer:** "Hooks run commands on your machine. Review the code before installing." HookHub is not affiliated with Anthropic.
- **Look:** Tailwind, Geist font, light and dark following the system setting.
- **Accessibility:** semantic list, one `h1`, an `h2` per card, visible focus, and link labels that include the hook name.

## 5. Technical design

Server components only; no client-side JavaScript of our own.

| File | Purpose |
| --- | --- |
| `data/hooks.ts` | `HookEntry`, `Category` and the curated list |
| `lib/github.ts` | Fetches one repo and returns a `Hook`, or `null` to hide it |
| `app/components/hook-card.tsx` | One card |
| `app/page.tsx` | Loads all hooks in parallel and renders the grid |
| `app/layout.tsx` | Title and description metadata |
| `app/globals.css` | Change the body font from Arial to Geist |

**Fetching.** `GET https://api.github.com/repos/{owner}/{name}`, one cached function call per repo using `"use cache"`. Success uses `cacheLife("days")`; temporary failure uses `cacheLife("minutes")` so it recovers soon. Set a request timeout of 5 seconds.

**Failures.** One bad repo must never break the page.

| Result | Behaviour |
| --- | --- |
| Success | Show live data |
| Archived or 404 | Hide the card and log a warning |
| Rate limit, 5xx, timeout, network error | Show the card with curated fallback data and log a warning |

**Rate limits.** GitHub allows 60 requests an hour per IP without a token, and one refresh uses 16. An optional server-only `GITHUB_TOKEN` raises the limit; recommend it for deployment. Use a token with no write permissions, and never prefix it with `NEXT_PUBLIC_`.

**Untrusted text.** Descriptions are written by third parties, so render them as plain text, never as HTML.

## 6. Done when

1. `/` shows a card for every listed repo that is live and not archived, each with a name, category, description and working link.
2. The grid shows 1, 2 and 3 columns at 375, 768 and 1280 px, with no horizontal scroll.
3. With GitHub unreachable, the page still builds and shows every card using fallback data.
4. A mistyped repo name hides only that card.
5. Adding a hook means editing only `data/hooks.ts`.
6. It is readable in light and dark mode, and usable by keyboard.
7. `npm run lint` and `npm run build` pass.

## 7. Later

Category filter and search, stars and last-updated dates, community submissions, detail pages with install snippets and hook events, and suggested repos from GitHub topic search.
