# explain-repo

`explain-repo` is a Codex skill for developers joining an unfamiliar codebase. It maps the architecture, follows real code paths across files, and shows where to start reading. Walkthroughs link to the files and symbols behind their claims.

## Install in Codex

Ask Codex to install the skill from this repository:

```text
$skill-installer Install skills/explain-repo from https://github.com/pavansharan007/explain-repo
```

For manual installation, copy the entire [`skills/explain-repo`](skills/explain-repo) directory into `~/.agents/skills/` for personal use or into `.agents/skills/` at the root of the repository you want to inspect. In either case, the copied directory should contain `explain-repo/SKILL.md` and its `references/` directory. See the [Codex skills documentation](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) for discovery and troubleshooting.

## Use it

Open a Codex session in the repository you want to understand. Mention `$explain-repo` to choose it explicitly. Codex can also select the skill from a matching natural-language request.

| Mode | Example prompt | What you get |
| --- | --- | --- |
| Full Tour | `$explain-repo Walk me through this repository.` | Annotated tree, architecture diagram, core execution paths, state and config, invariants, dev workflow, and reading order. |
| Focused Deep-Dive | `$explain-repo Trace how a retryable error reaches the worker queue.` | A scoped map and a step-by-step trace through the files and symbols that implement the behavior. |
| Quick Brief | `$explain-repo Give me a 60-second overview of this repo.` | A mental model, a compact tree, one core flow, and the first files to open. |

The skill reads the checkout and delivers in chat by default. Ask to save the result as `ARCHITECTURE.md` or `ONBOARDING.md` when you want a file. For large repos, it maps the major packages, verifies representative paths, and reports which areas it could only map or could not inspect.

## Worked example

The [task summary CLI walkthrough](examples/task-summary/WALKTHROUGH.md) shows what a Full Tour looks like for a small project. It traces a command from the CLI to its input parser and summary function, with source links you can follow.

## Repository layout

- [`skills/explain-repo/`](skills/explain-repo) is the complete installable skill. Its references define archetypes and output formats.
- [`examples/task-summary/`](examples/task-summary) contains a small sample project and its walkthrough.

The skill itself is Markdown and requires no runtime packages. The sample CLI uses Node.js.

## License

[MIT](LICENSE)
