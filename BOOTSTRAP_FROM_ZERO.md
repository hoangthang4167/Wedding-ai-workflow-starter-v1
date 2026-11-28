# Bootstrap from zero (Windows + PowerShell)

Use this guide because the application repository has not been created yet. Do not copy the AI rule files into a project folder until the Vite app exists.

## 1. Check prerequisites

Open PowerShell and run:

```powershell
node -v
npm -v
git --version
```

- Vite currently requires Node.js 20.19+ or 22.12+.
- If `node` or `npm` is not recognized, install the Node.js LTS Windows installer from https://nodejs.org/en/download/ and reopen PowerShell.
- If `git` is not recognized, install Git for Windows from https://git-scm.com/download/win and reopen PowerShell.

## 2. Create the React + TypeScript app

Choose a workspace location. Example:

```powershell
New-Item -ItemType Directory -Force "E:\Projects" | Out-Null
Set-Location "E:\Projects"
npm create vite@latest wedding-invitation -- --template react-ts
Set-Location ".\wedding-invitation"
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Confirm the default Vite + React page appears. Stop the dev server with `Ctrl+C`.

If you already have a preferred workspace folder, use that instead of `E:\Projects`. Do not create the project inside another unrelated repository.

## 3. Create the first Git baseline

Run from the `wedding-invitation` folder:

```powershell
git init -b main
git add .
git commit -m "chore: initialize React TypeScript app"
```

If Git asks for your identity, configure your own name and email (do not copy placeholder values):

```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Then retry the commit. If Git is already configured, do not change it.

## 4. Add the AI workflow kit

1. Extract `wedding-ai-workflow-starter.zip`.
2. Open the extracted `wedding-ai-workflow` folder.
3. Copy the **contents inside it** (including hidden `.github` and `.cursor` folders) into the root of `E:\Projects\wedding-invitation`.
4. Do not create a nested `wedding-ai-workflow` folder inside the app.
5. If a destination file already exists, compare and merge; do not blindly overwrite it.

The project root should now include at least:

```text
wedding-invitation/
├── .cursor/
│   └── rules/project.mdc
├── .github/
│   └── copilot-instructions.md
├── docs/
│   ├── AI_DECISION_LOG.md
│   ├── AI_DEVELOPMENT_WORKFLOW.md
│   ├── AI_TASK_TEMPLATE.md
│   └── TASKS.md
├── prompts/
├── public/
├── src/
├── AGENTS.md
├── ARCHITECTURE.md
├── PROJECT_SPEC.md
├── index.html
├── package.json
└── vite.config.ts
```

## 5. Review the initial project documents

Read these files before asking an agent to code:

- `PROJECT_SPEC.md` — initial MVP scope. Confirm or edit it.
- `ARCHITECTURE.md` — frontend stack and future backend boundary.
- `AGENTS.md` — shared engineering rules.
- `docs/TASKS.md` — task backlog.

These are starting drafts, not a substitute for your approval. Keep the first milestone limited to a responsive public invitation page using typed mock data.

## 6. Commit the AI rules and project docs

```powershell
git status --short
git add .
git commit -m "docs: add shared AI development workflow"
```

Inspect the staged changes before committing if you have edited anything. Never add `.env` files, tokens, passwords, or other secrets.

## 7. Create an empty GitHub repository

On GitHub, create a repository named `wedding-invitation`. For an existing local project, create it without initializing it with a README, `.gitignore`, or license. Then connect it (replace the placeholder with your actual repository URL):

```powershell
git remote add origin https://github.com/<your-account>/wedding-invitation.git
git push -u origin main
```

If `origin` already exists, inspect it with `git remote -v`; do not add a duplicate remote.

## 8. Configure the AI team safely

- Keep GitHub Copilot available for inline completion and small coding help.
- Use Antigravity as the primary writing agent for one assigned task at a time.
- Use Cursor as a read-only reviewer initially. Later, it may take a separate task in its own Git branch/worktree.
- Ask every agent to read `AGENTS.md`, `PROJECT_SPEC.md`, `ARCHITECTURE.md`, and `docs/TASKS.md` before acting.
- Do not let Antigravity and Cursor edit the same working folder at the same time.
- Do not enable parallel agents until the first single-agent task has been reviewed and tested successfully.

## 9. First safe prompt for Antigravity

```text
Read AGENTS.md, PROJECT_SPEC.md, ARCHITECTURE.md, and docs/TASKS.md.
Inspect the repository and report its structure, installed dependencies, available npm scripts, and current Git status.
Do not edit files, install packages, commit, push, or deploy.
Identify any mismatch between the actual repository and the project documents.
Recommend the smallest first implementation task, with files affected and acceptance criteria.
```
