# explain-repo

`explain-repo` gives developers a senior-engineer walkthrough of an unfamiliar codebase. It maps the architecture, traces execution across files, and links the code that supports each important claim.

## Quick start

From the repository you want to inspect, install the skill and select your coding agent.

```sh
npx skills add pavansharan007/explain-repo --skill explain-repo
```

For OpenCode, run `npx skills add pavansharan007/explain-repo --skill explain-repo --agent opencode --copy --yes`, then mention `@explain-repo` in a prompt. The [OpenCode setup guide](docs/installation.md#opencode) also covers the optional slash command.

In that agent, ask **“Use the explain-repo skill to walk me through this repository.”**

The package follows the Agent Skills format. The installer supports Codex, Claude Code, Cursor, GitHub Copilot, and other coding agents. See the [compatibility and installation guide](docs/installation.md) for agent IDs, manual installation, and a fallback for editors without skill discovery. [Agent Skills specification](https://agentskills.io/specification)

## Choose a walkthrough

| Mode | Example prompt | What you get |
| --- | --- | --- |
| Full Tour | “Walk me through this repository.” | An annotated tree, module boundaries, core execution paths, state and configuration, invariants, and a reading order. |
| Focused Deep-Dive | “Use explain-repo to trace how a failed job gets retried.” | A scoped map and the actual file-to-file handoffs for the requested behavior. |
| Quick Brief | “Use explain-repo to give me a 60-second overview.” | A mental model, a compact tree, one flow, and the first files to open. |

The skill reads the checkout and delivers in chat by default. Ask to save the result as `ARCHITECTURE.md` or `ONBOARDING.md` when you want a file. On large repos, it traces representative paths and reports inspection coverage.

## Worked example

The [task summary CLI walkthrough](examples/task-summary/WALKTHROUGH.md) shows what a Full Tour looks like for a small project. It traces a command from the CLI to its input parser and summary function, with source links you can follow.

## Repository layout

- [`skills/explain-repo/`](skills/explain-repo) contains the complete installable skill, its references, and its license.
- [`docs/`](docs) contains the installation and compatibility guide.
- [`examples/task-summary/`](examples/task-summary) contains a small CLI and its walkthrough.
- [`tests/`](tests) checks the package, documentation links, and sample CLI behavior.

The skill itself requires no runtime packages. See [Contributing](CONTRIBUTING.md) to run the repository checks or test an installation from a local checkout.

## License

[MIT](LICENSE)
