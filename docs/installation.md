# Installation and compatibility

The skill runs inside a coding agent with access to your repository. The editor hosts the agent, and the agent determines how skills are discovered and invoked.

## Install with the skills CLI

Use Node.js 22.20 or later for the installer. Run this in the repository you want to inspect. [Skills CLI installation reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-add)

```sh
npx skills add pavansharan007/explain-repo --skill explain-repo
```

Choose the agent interactively or pass its ID. Add `--global` for a personal installation across projects.

```sh
npx skills add pavansharan007/explain-repo --skill explain-repo --agent codex --yes
```

Add `--copy` when you need physical files in your agent's skills directory, such as on systems where symlinks are unavailable.

| Agent | Installer ID |
| --- | --- |
| Codex | `codex` |
| Claude Code | `claude-code` |
| Cursor | `cursor` |
| GitHub Copilot | `github-copilot` |
| Gemini CLI | `gemini-cli` |
| OpenCode | `opencode` |
| Antigravity | `antigravity` |
| Windsurf | `windsurf` |

The installer maintains the full list of supported agents and install paths. Installer support describes package placement. Skill selection, links, Mermaid rendering, and subagents depend on the running client. [Skills CLI supported agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)

## Install manually

Copy the entire [`skills/explain-repo/`](../skills/explain-repo) directory into the agent's project or personal skills directory. Preserve the folder name and its `references/` directory. For Codex, use `.agents/skills/` in the project or `~/.agents/skills/` for personal use. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

Open the target repository in the agent and ask it to use `explain-repo`. In Codex, you can also type `$explain-repo` to select it. If the skill is missing from the selector, verify that the installation contains `explain-repo/SKILL.md` and reopen the agent session.

## Use with an agent without skill discovery

Put a copy of [`skills/explain-repo/`](../skills/explain-repo) somewhere the agent can read. Open the target project and give the agent the path to that copy.

```text
Read <path-to-copy>/explain-repo/SKILL.md and its linked references.
Apply the skill to my current workspace and give me a Full Tour.
```

An agent with workspace file access can follow the Markdown workflow directly. If the agent can only read attachments, share the skill files and the relevant repository snapshot. The walkthrough can then cite the supplied snapshot and explain gaps in its coverage.
