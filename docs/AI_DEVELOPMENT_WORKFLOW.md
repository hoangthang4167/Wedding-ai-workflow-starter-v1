# AI Development Workflow

## 1. Operating model

Use a small AI-assisted engineering team with explicit authority boundaries:

| Participant | Main job | Default mode |
|---|---|---|
| Human owner | Prioritize, approve, test, merge, release | Decision maker |
| ChatGPT | Product analysis, task definition, architecture discussion, code review | Planner / reviewer |
| Antigravity | Execute the primary implementation task; coordinate isolated agents if needed | Lead coding agent |
| Cursor | Separate implementation task or independent review in another worktree | Specialist / second opinion |
| GitHub Copilot | Inline completion, small edits, explanations in VS Code | Local assistant |
| GitHub | Source control, task records, pull requests, history | Shared source of truth |

Do not pay for overlapping tools until the free workflow has been measured against real tasks.

## 2. Repository contract

The repository root `AGENTS.md` is the canonical shared rulebook. Each AI tool must be instructed to read it before acting. Tool-specific instruction files should point back to it rather than maintain conflicting copies.

Recommended supporting files:

```text
repository/
├── AGENTS.md
├── PROJECT_SPEC.md
├── ARCHITECTURE.md
├── docs/
│   ├── AI_DEVELOPMENT_WORKFLOW.md
│   ├── AI_TASK_TEMPLATE.md
│   ├── TASKS.md
│   ├── DATABASE_SCHEMA.md       # add when database design starts
│   └── AI_DECISION_LOG.md       # record approved decisions
├── .github/
│   └── copilot-instructions.md
├── .cursor/
│   └── rules/
│       └── project.mdc
└── prompts/
    ├── ANTIGRAVITY_START_PROMPT.md
    └── CURSOR_REVIEW_PROMPT.md
```

Keep product requirements and architectural decisions in Markdown files committed to Git. Chat histories are not the project's source of truth.

## 3. Standard task lifecycle

### Stage 0 — Intake

Human describes one outcome, not an entire application. ChatGPT turns it into a task using `AI_TASK_TEMPLATE.md`.

The task must define the user outcome, scope, exclusions, files/interfaces involved, acceptance criteria, and verification.

### Stage 1 — Ready check

The assigned writing agent:

1. Reads root `AGENTS.md` and relevant docs.
2. Inspects the existing code instead of assuming a scaffold or file structure.
3. Checks current branch and `git status --short`.
4. Inspects `package.json` scripts and installed dependencies.
5. Summarizes approach, changed files, risks, and tests.

If user changes are present or the task has unresolved decisions, stop before editing.

### Stage 2 — Assign one writing owner

Default assignment:

- Antigravity: main implementation owner.
- Cursor: read-only reviewer, or a separate task on its own branch/worktree.
- Copilot: inline help for the human or current owner; do not run it as a competing editor.
- ChatGPT: clarify/review; do not treat its suggestions as approved changes automatically.

One task has one writing owner and one active worktree. This is the simplest way to prevent conflicting edits.

### Stage 3 — Implement in a controlled scope

The writing owner implements only the agreed task. It should avoid unrelated refactoring, new packages, hidden schema changes, or speculative functionality.

For frontend-first delivery, use React + TypeScript + Vite with CSS Modules and typed mock data until real backend integration has been approved. Do not build backend infrastructure just because it appears on the long-term roadmap.

### Stage 4 — Verify

Run only commands supported by the repository. First inspect available scripts with `npm run` (or the package manager already used by the project). Depending on available scripts, use typecheck, lint, unit tests, and production build.

Then inspect:

```bash
git diff --check
git status --short
git diff --stat
```

For visual changes, check at least a narrow mobile viewport and a desktop viewport. For forms, test valid, invalid, pending, success, and failure states where relevant.

### Stage 5 — Independent review

Cursor or ChatGPT may review the completed diff without editing the same working tree. The review should prioritize:

1. Does it meet every acceptance criterion?
2. Are there logic or TypeScript errors?
3. Are accessibility and responsive states handled?
4. Are security and privacy boundaries respected?
5. Are there regressions, duplicate abstractions, unnecessary packages, or unrelated edits?
6. Are tests meaningful and is the test report truthful?

Reviewer findings must identify file and location, severity, impact, and a suggested fix. Do not make speculative style suggestions blockers.

### Stage 6 — Human acceptance and Git

The human inspects the diff, runs the app, performs manual QA, and decides whether to accept it. Only then should the human authorize commit, push, merge, or deployment.

Suggested commit style:

- `feat: add wedding invitation hero section`
- `fix: correct mobile gallery overflow`
- `test: cover RSVP form validation`
- `docs: define AI development workflow`

### Stage 7 — Update project memory

Update `docs/TASKS.md` and `docs/AI_DECISION_LOG.md` when status or an approved decision changes. Keep entries concise and factual. Record unresolved items as open questions; do not let an AI silently decide them.

## 4. Parallel work: when and how

Parallelize only tasks with independent files and stable interfaces. Examples:

- Agent A builds `WeddingHero` and its module CSS.
- Agent B builds `EventDetails` and its module CSS.
- Agent C reviews the agreed component props and accessibility requirements without writing code.

Do not parallelize work that simultaneously changes shared routing, global CSS, package manifests, shared domain types, database schema, or the same parent component unless an integration owner has explicitly coordinated it.

Before parallel work, define:

- Parent task and child task IDs.
- One branch/worktree per writing agent.
- Owned files and prohibited files.
- Shared types, props, API contract, and event names.
- Integration owner and order of integration.

### Optional Git worktree workflow (PowerShell)

Run from the main repository directory after the working tree is clean and the base branch is up to date:

```powershell
# Create a separate worktree and branch for Agent A
git worktree add ..\wedding-invitation-fe-101 -b feature/FE-101-wedding-hero main

# Create a separate worktree and branch for Agent B
git worktree add ..\wedding-invitation-fe-102 -b feature/FE-102-event-details main

# List worktrees
git worktree list
```

Each agent must be opened in its own worktree folder. Never point two writing agents at the same folder. Replace `main` if the repository uses a different base branch.

After changes are reviewed and merged by the human, cleanup may be done only after checking for uncommitted work:

```powershell
git -C ..\wedding-invitation-fe-101 status --short
# After confirming it is safe and the branch is merged:
git worktree remove ..\wedding-invitation-fe-101
```

Do not remove a worktree or delete a branch while it contains uncommitted or unmerged work.

## 5. Handoffs between tools

A handoff must include a compact written packet, not just “continue where the other AI stopped.” Include:

- Task ID and current status.
- Relevant docs and files to read.
- Branch/worktree path.
- What has been changed.
- Checks already run and results.
- Remaining work and known issues.
- Explicit permission boundary (read-only review or write access to assigned files).

Example: “Review only; do not modify files. Task FE-101. Read AGENTS.md and docs/AI_TASK_TEMPLATE.md. Inspect branch feature/FE-101-wedding-hero. Check acceptance criteria, mobile layout, semantics, TypeScript, and the diff. Return findings by severity.”

## 6. Escalation rules

Stop and ask the human before any dependency addition, framework/tool change, schema or migration change, authentication/authorization change, API contract change, paid service integration, environment/deployment change, destructive Git command, broad deletion, or scope expansion.

If two approved docs disagree, identify the exact conflict and ask the human to decide. Do not update both documents to make an unapproved approach appear official.

## 7. Cost-control policy

1. Start with existing free tools and existing subscriptions.
2. Assign one primary coding agent per task; avoid paying two tools to do the same implementation.
3. Use a second model for high-impact review, difficult debugging, or comparing competing designs—not for every small edit.
4. Prefer local checks and existing scripts before spending API credits on repeated explanations.
5. Before enabling a paid model/API, estimate expected usage and ask the human to approve the cost.
6. Keep a simple monthly note of tool limits, time saved, and tasks blocked by quotas. Upgrade only when a real bottleneck is demonstrated.

## 8. Success metrics

Review this process after the first 5–10 tasks:

- Percentage of tasks accepted without major rework.
- Number of regressions introduced by AI changes.
- Time spent reviewing versus implementing.
- Number of overlapping edits / Git conflicts.
- Free quota exhaustion and whether it blocked delivery.
- Whether the human can explain the code that was merged.

A successful AI workflow reduces repetitive work without reducing the developer's understanding or control.
