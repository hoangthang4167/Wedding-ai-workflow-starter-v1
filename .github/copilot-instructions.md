# GitHub Copilot repository instructions

Before answering, suggesting code, or editing this repository:

1. Read the root `AGENTS.md`. It is the canonical engineering contract for all AI tools.
2. Read the relevant product and architecture documents before changing behavior.
3. Follow the task scope and file ownership. Do not edit files outside the assigned task.
4. Do not add dependencies, change architecture, or modify database/auth/deployment settings without human approval.
5. Do not expose secrets or read `.env` values into chat. Never commit credentials.
6. Do not commit, push, merge, deploy, or run destructive Git commands unless the human explicitly authorizes the exact action.
7. Report changed files, checks actually run, and anything not verified. Never claim a test passed unless it was run.

If `AGENTS.md` or a relevant project document is missing or conflicts with the task, stop and explain the gap rather than inventing policy.
