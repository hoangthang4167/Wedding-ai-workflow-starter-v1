# AI Task Template

Copy this template for each task. Keep one task focused on one outcome.

```md
## [TASK-ID] Task title

**Status:** Backlog | Ready | In Progress | Review | Blocked | Done
**Priority:** P0 | P1 | P2 | P3
**Writing owner:** Antigravity | Cursor | Human | Unassigned
**Reviewer:** Cursor | ChatGPT | Human | Unassigned
**Branch:** feature/TASK-ID-short-name
**Worktree:** main repo | path to isolated worktree

### 1. Goal
What should the user be able to do, or what problem should be solved?

### 2. Context
Relevant product requirement, existing behavior, screenshots, files, or related tasks.

### 3. In scope
- ...

### 4. Out of scope
- ...

### 5. Constraints
- Follow root `AGENTS.md`.
- Use the approved stack and existing dependencies.
- Do not add packages or change architecture without approval.
- Do not commit, push, merge, or deploy unless explicitly authorized.

### 6. Expected files / ownership
- `path/to/file`: create or modify because ...
- Do not modify: `path/to/shared-file` (unless approved).

### 7. Acceptance criteria
- [ ] Observable behavior 1.
- [ ] Observable behavior 2.
- [ ] Responsive / accessibility requirement.
- [ ] Error / empty / loading state where relevant.

### 8. Verification
- [ ] Relevant typecheck / lint / test / build scripts (list actual scripts).
- [ ] Manual test steps.
- [ ] `git diff --check`.
- [ ] Review changed files for unrelated edits and secrets.

### 9. Risks / dependencies / open questions
- ...

### 10. Handoff report
- Changed files:
- Commands run and exact results:
- Manual QA still required:
- Known limitations:
- Proposed commit message:
```

## Ready checklist

A task is Ready only when the goal, scope, acceptance criteria, writing owner, and verification approach are sufficiently clear. If a critical product or API decision is missing, record it as an open question rather than guessing.
