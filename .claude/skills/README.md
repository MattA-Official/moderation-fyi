# Claude skills

Project skills for [Claude Code](https://code.claude.com/docs/en/skills). Claude loads them automatically when you work in this repository. Model-invoked skills fire on their own when a request matches; user-invoked ones run only when you type `/<skill-name>`.

These skills are tooling for building the website. They don't change the [AI usage policy](../../content/pages/ai-policy.md): guides, templates, articles and bios under `content/` are still written by people. In particular, `better-writing` is for interface strings in `app/` (buttons, labels, errors, empty states), never for anything under `content/`.

## Where they come from

Every skill is copied unchanged from its upstream repository, apart from the `agents/` folders (OpenAI Codex metadata, which Claude Code doesn't use). Each skill folder carries its upstream `LICENSE`, and `impeccable` also carries its `NOTICE.md`. To update a skill, copy the folder again from upstream and update the commit below.

| Source | Licence | Commit copied | Skills |
| --- | --- | --- | --- |
| [mattpocock/skills](https://github.com/mattpocock/skills), © 2026 Matt Pocock | MIT | `26fa27a` | `grill-me`, `grilling`, `handoff`, `diagnosing-bugs`, `tdd`, `writing-for-agents` |
| [jakubkrehel/skills](https://github.com/jakubkrehel/skills), © 2026 Jakub Krehel | MIT | `db4bc36` | `better-interface`, `better-accessibility`, `better-typography`, `better-layout`, `better-writing`, `better-colors`, `better-ui`, `better-motion`, `interface-review`, `viewport-audit` |
| [emilkowalski/skills](https://github.com/emilkowalski/skills), © 2026 Emil Kowalski | MIT | `8191efe` | `fix-layout-shift` |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable), Renaissance Geek, Inc. | Apache-2.0 | `bc91dce` (skill 4.13.8, engine 0.1.42) | `impeccable`, copied from that repo's released `.claude/skills/impeccable` |

## What each one is for

**Planning and working**

- `grill-me` (user-invoked) interviews you about a plan, round by round, until every decision is settled. It hands off to `grilling`, which Claude can also start on its own when you ask to be grilled.
- `handoff` (user-invoked) writes a handoff note to your temp folder so a fresh session can pick up the work.
- `writing-for-agents` is a reference for writing skills, `CLAUDE.md` and other documents an agent reads.

**Code**

- `diagnosing-bugs` works through a hard bug by building a feedback loop that reproduces it before guessing at causes.
- `tdd` is test-first development with Vitest in mind: agree the seams, then one failing test and one fix at a time. It mentions `codebase-design` and `code-review` skills from the same upstream that aren't copied here; Claude Code's built-in `/code-review` covers the second.

**Interface**

- `better-interface` reviews a page or flow across seven areas and returns one ranked report. It loads the seven `better-*` skills below as its sources of truth.
- `better-accessibility`, `better-typography`, `better-layout`, `better-writing`, `better-colors`, `better-ui` and `better-motion` each review and fix one area on their own too. `better-motion`'s recipes are mostly React and Motion; the CSS ones apply here.
- `interface-review` (user-invoked) reviews a branch, pull request or uncommitted change for interface problems it introduced, then hands off to `better-interface`.
- `viewport-audit` (user-invoked) sweeps every route from 320px to 1920px, fixes what breaks and saves before and after screenshots. Its two scripts, `measure.js` and `sweep.mjs`, only measure the page in a local browser. It needs Playwright or `agent-browser`, and falls back to reading the source when neither is installed.
- `fix-layout-shift` finds content that jumps while fonts, images or data load, and fixes the cause. Its full workflow asks to install `playwright-core` and ffmpeg as dev tools; say no if you'd rather it worked from the code and DevTools alone.

**Design**

- `impeccable` (`/impeccable <command>`) is a design skill with 24 commands, such as `critique`, `audit`, `polish`, `typeset` and `layout`. Use the Read mode for guides and articles. It may write `PRODUCT.md`, `DESIGN.md` and a `.impeccable/` folder in the repository.

### What Impeccable runs

Unlike the other skills, Impeccable runs a program. Every command goes through `scripts/impeccable`, a shell launcher. The launcher looks for the Impeccable engine, a compiled Rust program, and if it can't find one it downloads version 0.1.42 from the project's GitHub releases into `~/.impeccable/bin/`. It refuses the download unless its SHA-256 matches `scripts/engine-checksums.txt`. The engine is open source in the same repository.

The engine contacts impeccable.style to check for updates and, for new designs, to fetch design starting points. It can also send an anonymous record of which option you chose; it asks the first time, and `impeccable telemetry off`, `DO_NOT_TRACK=1` or `IMPECCABLE_NO_TELEMETRY=1` turn that off. `IMPECCABLE_OFFLINE=1` stops the update check and the design fetch too.

`scripts/live-browser*.js` and `modern-screenshot.umd.js` run only in live mode. They are injected into the local dev server's pages and talk to the engine on `localhost`. `scripts/data/font-index.json` is font data the engine reads.

Left out on purpose:

- Impeccable's hooks, which would run the engine after every edit and at the end of every turn. Turn them on with `/impeccable hooks on` if you want them.
- Its five helper agents (`.claude/agents/impeccable-*.md`). Without them the skill uses the fallback instructions in `reference/degraded/`.
