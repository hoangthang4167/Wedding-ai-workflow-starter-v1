# AGENTS.md — Shared AI Engineering Rules

> **Purpose:** This file is the canonical working contract for every AI tool and human contributor in this repository.
> **Product:** Wedding Invitation Platform (frontend-first).
> **Primary stack:** React + TypeScript + Vite, CSS Modules. Backend and database are introduced in later phases.

## 1. Source of truth

Before making changes, read this file and the relevant project documents:

1. `PROJECT_SPEC.md` — product scope and acceptance criteria.
2. `ARCHITECTURE.md` — approved architecture and technical decisions.
3. `docs/TASKS.md` or the task description supplied by the human — current task and status.
4. `docs/DATABASE_SCHEMA.md` — only when a task touches data or persistence.

If a referenced file does not exist, do not invent its contents. Report that it is missing and work only from the explicit task and existing code.

When information conflicts, use this order:

1. The latest explicit instruction from the human for the current task.
2. Approved decisions in `ARCHITECTURE.md` / `PROJECT_SPEC.md`.
3. This `AGENTS.md`.
4. Existing implementation and conventions.

Do not silently change an approved decision. Explain the conflict and propose an option.

## 2. Product and delivery strategy

- Build the wedding invitation product incrementally, starting with a polished public invitation page.
- Keep the first milestone frontend-first. Use typed mock data when the backend is not yet available.
- Do not add admin, multi-tenant, billing, AI features, or other platform-level scope unless the current task explicitly includes them.
- The long-term direction may include a dashboard, multiple invitations, guest management, RSVP persistence, authentication, image storage, and an API. Treat these as roadmap items, not assumed MVP requirements.
- Optimize for maintainable code, responsive UX, accessibility, and a demonstrable portfolio project.

## 3. Approved technology defaults

Use these defaults unless the repository or an approved architecture decision says otherwise:

- Frontend: React + TypeScript + Vite.
- Styling: CSS Modules and standard CSS. Prefer mobile-first responsive styles.
- Routing: use the router already installed; do not add or replace a router without approval.
- Forms: native form controls initially. Use React Hook Form / Zod only when already approved or explicitly requested.
- HTTP: browser Fetch API unless the project already standardizes another client.
- Backend (later phase): Node.js + Express, preferably TypeScript when backend work begins.
- Data / platform (later phase): PostgreSQL and Supabase services for Auth and Storage when the relevant phase is approved.
- Tests: use the test runner and scripts already configured. Do not assume that Vitest, Playwright, or another test tool is installed.

Do not install a new package, change the build tool, or upgrade major dependencies without explaining why and receiving human approval.

## 4. Team roles and authority

| Role | Default responsibility | Must not do |
|---|---|---|
| Human owner | Product decisions, priorities, approval, manual QA, merge and release | Delegate final accountability to an AI |
| ChatGPT (architect/reviewer) | Clarify requirements, write task specs, propose architecture, review diffs and explain | Claim to have run code or inspected files it has not actually accessed |
| Antigravity (lead executor) | Main implementation agent for an assigned task; coordinate isolated sub-agents when appropriate | Dispatch overlapping write tasks against the same files or merge unreviewed work |
| Cursor (specialist/reviewer) | Implement a separately assigned task in its own branch/worktree, or perform read-only review | Independently edit the lead agent's working tree without explicit handoff |
| GitHub Copilot (inline assistant) | Completion, small edits, explanations, local debugging assistance | Become a second autonomous owner of the same task while another agent is editing it |

**One task = one writing owner.** At any moment, only one agent may make changes to a given branch/worktree. Other agents must review read-only or work in separate worktrees with non-overlapping file ownership.

The human is the only default authority for approving scope changes, dependency additions, schema changes, destructive Git operations, merges, pushes, and deployments.

## 5. Mandatory task protocol

Every task must contain:

- Task ID and title.
- User-visible goal / problem.
- In-scope and out-of-scope items.
- Expected files or modules, if known.
- Constraints and dependencies.
- Acceptance criteria that can be checked.
- Verification steps.

For each assigned task, follow this sequence:

### A. Understand

1. Read this file and relevant project documents.
2. Inspect the repository structure and current implementation.
3. Run `git status --short` and identify the current branch.
4. Inspect `package.json` and available scripts before choosing commands.
5. Restate the task, assumptions, affected areas, and acceptance criteria.

Do not start implementation if the working tree contains unexplained user changes. Preserve them and ask the human how to proceed.

### B. Plan

1. List the files to create or modify.
2. Describe the implementation approach briefly.
3. Identify possible regressions, accessibility concerns, security concerns, and test cases.
4. Identify any interface/API/data contract that must be agreed before parallel work.

For a small, low-risk change, keep the plan short. For a cross-cutting or high-risk change, wait for human approval of the plan.

### C. Implement

- Make the smallest complete change that satisfies the task.
- Follow the existing naming, formatting, component, and folder conventions.
- Reuse existing components and utilities where appropriate; do not create duplicate abstractions.
- Keep components focused and props/data types explicit.
- Avoid `any`; use `unknown` and narrow types when the shape is uncertain.
- Do not suppress TypeScript or lint errors with `@ts-ignore`, broad eslint disables, or unsafe casts merely to make checks pass. Explain any exceptional suppression.
- Keep content and data separate from presentation where practical.
- Use semantic HTML, keyboard-accessible interactions, visible focus states, labels, and meaningful alt text.
- Design mobile-first and check at narrow and wide viewports.
- Do not add unrelated cleanup or refactoring to a feature task.

### D. Verify

1. Inspect available scripts with `npm run` (or the package manager already used by the repo).
2. Run the relevant checks that actually exist: typecheck, lint, tests, and production build.
3. Run `git diff --check` and review the full diff.
4. Report checks that were not available or not run. Never claim a check passed unless it was executed and passed.
5. Give manual QA steps for anything that cannot be reliably tested automatically.

### E. Report and hand off

Every completed task report must include:

- What changed and why.
- Files created / modified.
- Commands executed and exact pass/fail results.
- Manual QA still required.
- Known limitations, risks, or follow-up tasks.
- Proposed commit message (do not commit by default).
- Confirmation that no unrelated files were changed, or a list of exceptions.

## 6. Parallel-agent protocol

Parallel work is allowed only when tasks are genuinely separable.

Before starting parallel work:

1. Split the parent task into independent child tasks with unique IDs.
2. Assign one branch or Git worktree to each writing agent.
3. Specify file ownership and prohibit edits outside that scope.
4. Agree shared interfaces first: component props, exported types, API request/response contracts, and route names.
5. Name one integration owner. The integration owner resolves conflicts and performs the final integrated test.

Good parallel example:

- Agent A: `WeddingHero` component and its own CSS Module.
- Agent B: `EventDetails` component and its own CSS Module.
- Agent C: read-only review of the agreed component API.

Bad parallel example:

- Two agents editing `App.tsx`, global styles, routing, and shared types at the same time.

If file ownership unexpectedly overlaps, stop and report the overlap. Do not guess which implementation should win.

## 7. Git and workspace safety

- Never discard, overwrite, or reformat unrelated user changes.
- Do not run destructive commands such as `git reset --hard`, `git clean -fd`, forced checkout, force push, or history rewrite unless the human explicitly requests that exact operation after the impact is explained.
- Do not commit, push, merge, rebase, tag, release, or deploy unless the human explicitly authorizes the action.
- Prefer a feature branch for every task: `feature/<TASK-ID>-<short-name>`.
- Bug fixes use: `fix/<TASK-ID>-<short-name>`.
- Keep commits small and focused when commit permission is granted.
- Before handoff, inspect `git status --short`, `git diff --stat`, and `git diff --check`.
- Do not delete branches or worktrees until the human confirms the work is merged and no uncommitted changes remain.

## 8. Security and privacy rules

- Never expose, copy into chat, commit, or print secrets, tokens, passwords, private keys, or the contents of `.env` files.
- Use `.env.example` with placeholder values only. If debugging configuration, report variable names and whether they are present; redact values.
- Never put service-role keys or server secrets in frontend code or `VITE_*` variables.
- Validate all untrusted input on the server when backend endpoints exist. Client-side validation is for UX, not a security boundary.
- Use parameterized database queries or the approved data access library.
- Apply authorization checks on the server / database, not only by hiding UI controls.
- Treat uploaded files, guest messages, names, URLs, and user-provided content as untrusted input.
- Avoid rendering untrusted HTML. Do not use `dangerouslySetInnerHTML` unless explicitly approved and safely sanitized.
- Do not add tracking, analytics, CAPTCHA, payment, email, or third-party integrations without approval and a privacy review.

## 9. Frontend quality rules

- Prefer semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`, `button`, and appropriate form elements.
- Use buttons for actions and links for navigation.
- Every form control must have an accessible label.
- Do not use clickable `div` elements when a button or link is appropriate.
- Provide loading, empty, success, and error states when relevant.
- Make image dimensions/aspect ratios predictable to reduce layout shift; lazy-load below-the-fold imagery where appropriate.
- Avoid unnecessary dependencies and global CSS leakage.
- Keep responsive behavior intentional; do not solve layout issues with arbitrary fixed widths that break mobile.

## 10. Backend / database quality rules (when those phases begin)

- Agree schema and API contracts in the relevant docs before implementation.
- Validate request bodies, path parameters, query parameters, and uploaded file metadata.
- Return consistent HTTP status codes and error shapes; do not leak stack traces or secrets to clients.
- Implement authorization for every protected operation.
- Apply rate limiting / anti-spam controls to public submission endpoints such as RSVP and guestbook.
- Define database constraints and indexes based on actual query patterns.
- Use migrations or a documented, repeatable schema-change process. Do not make silent production schema changes.
- Keep Supabase Row Level Security (RLS) enabled and policies explicit wherever Supabase is used.

## 11. Change-control triggers

Stop and request human approval before:

- Adding, removing, or upgrading dependencies.
- Changing framework, router, build tool, directory architecture, or styling strategy.
- Modifying database schema, migrations, authentication, authorization, or storage permissions.
- Changing public API contracts or persisted data formats.
- Deleting files or large blocks of code not clearly obsolete.
- Introducing paid services, API usage, external integrations, analytics, or user-data processing.
- Changing deployment configuration, domains, environment variables, or production resources.
- Expanding the task beyond its acceptance criteria.

You may make a proposal without approval; do not silently perform the change.

## 12. Definition of Done

A task is complete only when:

- All acceptance criteria are addressed.
- The change is scoped and follows repository conventions.
- Relevant type/lint/test/build checks have been run, or unavailable checks are clearly disclosed.
- The diff has been reviewed for unrelated changes, secrets, debug code, and accidental generated files.
- Manual QA instructions and remaining risks are documented.
- The human has reviewed and accepted the result.

**Never equate “code generated” with “task complete.”**
