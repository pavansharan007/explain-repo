# Contributing

Use Node.js 24 for the same development environment as CI.

```sh
npm ci
npm test
```

The tests check Agent Skills metadata, package contents, local Markdown links, and the sample CLI's success and failure paths. The [GitHub Actions workflow](.github/workflows/ci.yml) runs the same checks on Linux, macOS, and Windows.

## Test a local installation

From a scratch project, point the skills CLI at the checkout. Replace the path and agent ID for your test.

```sh
npx skills add "/path/to/explain-repo" --skill explain-repo --agent codex --copy --yes
```

Try these prompts in the installed agent against the [sample CLI](examples/task-summary).

| Prompt | Expected behavior |
| --- | --- |
| “Use explain-repo to walk me through this repository.” | Seven sections, a repo map, and traces for valid and malformed input. |
| “Use explain-repo to trace how malformed tasks reach stderr.” | A focused trace from `main` to `parseTasks` and the terminal error handler. |
| “Use explain-repo to give me a 60-second overview.” | A compact map, one primary flow, and up to three starting files. |

For changes to large-repo behavior, try a workspace with multiple packages. Verify that the walkthrough follows at least one real cross-package dependency and reports inspection coverage. Where the client supports delegation, check that the agent verifies the integration points before combining its findings.

Keep shared instructions in [SKILL.md](skills/explain-repo/SKILL.md) and mode details in the relevant reference. For client-specific changes, record the agent, platform, and what you verified in the pull request.
