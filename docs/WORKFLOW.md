# WORKFLOW.md

Agent rules (content, security, tools, Git, reporting) are defined in
`AGENTS.md`. This file covers who does what and how work is handed off.

## Responsibilities

- **Repository owner** — sets direction, makes final product decisions,
  approves client-facing content, reviews the Preview, and authorizes
  publishing, merging and deploying.
- **ChatGPT** (architect/planning partner) — turns direction into a task
  specification (scope, constraints, acceptance criteria), reviews the PR
  against it, and may recommend approval or corrections. It does not grant
  merge/deploy authorization.
- **Codex** (implementation agent, in VS Code) — implements the approved
  task following `AGENTS.md`, verifies it, reports results and limitations,
  and addresses review feedback. Claude Code may fill this role under the
  same rules.
- **GitHub** — holds branches, commits and Pull Requests as the shared
  source of truth and review record. A pushed branch or open PR is not an
  approval.

The owner may explicitly delegate a specific action. Delegation covers that
action only.

## Collaboration loop

1. **Owner** sets direction.
2. **ChatGPT** writes the task specification.
3. **Codex** implements it on a feature branch.
4. **Codex** verifies the change (Playwright for UI/browser checks, Context7
   for library/API correctness) before reporting it done.
5. **Owner** authorizes publishing; **Codex** commits, pushes and opens the
   PR on GitHub.
6. **ChatGPT** reviews the diff/PR against the specification.
7. **Codex** addresses feedback with further small commits on the same
   branch, with the same publish authorization requirement.
8. **Owner** reviews the Preview and gives final approval. The branch is
   merged/deployed only once approved, and only as explicitly instructed.

## Git workflow

- Work happens on feature branches, not directly on `main`, unless the
  repository owner explicitly instructs otherwise.
- Branch naming: short, descriptive, kebab-case (e.g. `docs/workflow-setup`,
  `hero-layout-refinement`).
- Commits should be small and reviewable — one logical change per commit,
  clear commit message.
- No force-push, history rewriting, or branch deletion without explicit
  instruction.
- Merging to `main`, pushing, and deploying are explicit, owner-approved
  steps — not implied by "implementation done."

## Repository/PR as the async handoff layer

For implementation tasks that produce repository changes, the repository and
GitHub Pull Requests are the asynchronous communication layer between the
implementation agent and ChatGPT:

1. Work on a dedicated feature branch.
2. Verify the implementation before reporting completion.
3. Only after explicit owner authorization to publish the work, commit and
   push the feature branch.
4. Create a GitHub Pull Request when GitHub CLI/API access is available.
5. The PR is the primary handoff artifact from the implementation agent
   to ChatGPT — ChatGPT reviews the PR itself, not a separate report.

### PR description structure

Every PR description contains this structured handoff, in this order:

- `## Summary` — what changed and why.
- `## Files changed` — important files/components affected.
- `## Verification` — tests, build, Playwright/browser checks, Context7
  verification when relevant.
- `## Issues / limitations` — unresolved problems, known limitations, or
  `None`.
- `## Decisions needed` — decisions requiring product owner/architect input,
  or `None`.
- `## Review focus` — what ChatGPT should pay particular attention to.

### Authority rules

- Creating a report or recommending a next step does not authorize
  merge/deploy.
- ChatGPT reviews the PR and may recommend approval or corrections.
- Final product decisions and merge/deploy authorization remain with the
  repository owner, unless a specific action is explicitly delegated.

### What does not belong in the repository

- No continuously modified `STATUS.md` or similar running log for routine
  task reports — the PR description is the report.
- No chat transcripts stored in the repository.
- Git history stays focused on actual project work and durable
  documentation, not process narration.
