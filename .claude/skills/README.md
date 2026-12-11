# Claude skills

Project skills for [Claude Code](https://code.claude.com/docs/en/skills). Claude loads them automatically when you work in this repository. Model-invoked skills fire on their own when a request matches; user-invoked ones run only when you type `/<skill-name>`.

These skills are tooling for building the website. They don't change the [AI usage policy](../../content/pages/ai-policy.md): guides, templates, articles and bios under `content/` are still written by people. In particular, `better-writing` is for interface strings in `app/` (buttons, labels, errors, empty states), never for anything under `content/`.

## Where they come from

Every skill is copied unchanged from its upstream repository, apart from the `agents/` folders (OpenAI Codex metadata, which Claude Code doesn't use). Each skill folder carries its upstream `LICENSE`. To update a skill, copy the folder again from upstream and update the commit below.

| Source | Licence | Commit copied | Skills |
| --- | --- | --- | --- |
| [mattpocock/skills](https://github.com/mattpocock/skills), © 2026 Matt Pocock | MIT | `26fa27a` | `grill-me`, `grilling`, `handoff`, `diagnosing-bugs`, `tdd`, `writing-for-agents` |
| [jakubkrehel/skills](https://github.com/jakubkrehel/skills), © 2026 Jakub Krehel | MIT | `db4bc36` | `better-interface`, `better-accessibility`, `better-typography`, `better-layout`, `better-writing`, `better-colors`, `better-ui`, `better-motion`, `interface-review`, `viewport-audit` |
| [emilkowalski/skills](https://github.com/emilkowalski/skills), © 2026 Emil Kowalski | MIT | `8191efe` | `fix-layout-shift` |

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
