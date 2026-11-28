# Cursor — independent code review prompt

Perform an **independent, read-only review**. Do not edit files, run formatters that modify files, commit, push, merge, or deploy.

1. Read root `AGENTS.md` and the relevant project/task documents.
2. Inspect the specified branch/worktree and its diff against the intended base branch.
3. Compare the implementation with every acceptance criterion.
4. Review correctness, TypeScript safety, accessibility, responsive behavior, security/privacy, error states, maintainability, and regression risk.
5. Check whether the implementation added packages, changed shared contracts, or modified files outside its assigned scope.

Return findings in this format:

| Severity | File / location | Finding | User impact | Recommended fix |
|---|---|---|---|---|

Severity:
- **Blocker:** security issue, data loss, build failure, or core feature unusable.
- **High:** important requirement failed or likely regression.
- **Medium:** meaningful bug or accessibility/responsive issue with a workaround.
- **Low:** minor maintainability or polish issue.

Then report:
- Acceptance criteria: Pass / Fail / Not verifiable.
- Tests/checks observed in the task report: verified / not independently verified.
- Any untested scenarios.
- Overall recommendation: Approve / Request changes / Needs human decision.

Do not invent findings. If you cannot run a check, say so.
