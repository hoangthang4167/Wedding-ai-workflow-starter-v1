# Wedding Invitation — AI Workflow Starter Kit

This kit is prepared for a **new project that has not been initialized yet**. It contains shared AI rules, workflow guidance, and starter product/architecture documents for a frontend-first Wedding Invitation project.

## Correct setup order

1. Install/check Node.js, npm, and Git. Current Vite compatibility requires Node.js 20.19+ or 22.12+.
2. Create the app with Vite's `react-ts` template:
   `npm create vite@latest wedding-invitation -- --template react-ts`
3. Run `npm install` and `npm run dev`; confirm the starter page works.
4. Initialize Git and create the first baseline commit.
5. Copy the **contents** of this kit into the newly created project's root folder. Merge carefully if a file already exists.
6. Read and approve `PROJECT_SPEC.md` and `ARCHITECTURE.md` before implementation tasks.
7. Create an empty GitHub repository and connect/push the local repository.
8. Configure AI tools and start with one small task and one writing agent.

See `BOOTSTRAP_FROM_ZERO.md` for the full Windows PowerShell walkthrough.

## Included files

- `AGENTS.md` — canonical shared rules for AI tools and contributors.
- `PROJECT_SPEC.md` — initial product scope draft to review.
- `ARCHITECTURE.md` — approved-stack proposal and frontend-first boundaries.
- `docs/AI_DEVELOPMENT_WORKFLOW.md` — task lifecycle, roles, handoffs, parallel work, worktree process, and cost control.
- `docs/AI_TASK_TEMPLATE.md` — reusable task specification.
- `docs/TASKS.md` — initial backlog and task statuses.
- `docs/AI_DECISION_LOG.md` — record of decisions approved by the project owner.
- `.github/copilot-instructions.md` — Copilot entry point referencing `AGENTS.md`.
- `.cursor/rules/project.mdc` — Cursor project rule referencing `AGENTS.md`.
- `prompts/ANTIGRAVITY_START_PROMPT.md` — lead-agent prompt.
- `prompts/CURSOR_REVIEW_PROMPT.md` — independent read-only review prompt.

## Important

The kit does not create the React app, install AI tools, connect services, or synchronize AI chat histories. It provides repository-level instructions. Each AI must be explicitly told to read `AGENTS.md` and the relevant project documents before starting work.
