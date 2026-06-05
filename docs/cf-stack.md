# Stack Document — james-phone-real-pilot

Disposable pilot repo for the James phone-driven real-repo lane (`/run-real`). Real repo + real remote,
low stakes. Edits land on local branches only; **pushes are disabled** (`push.enabled: false`).

## Runtime
- Node.js (ESM). No build step.

## Layout
- `src/` — source modules.
- `test/` — tests, run with `node --test`.
- `README.md` — notes.
- `docs/` — this stack document.

## Test / acceptance
- `npm test` (runs `node --test`). Must pass before a change is accepted.

## Conventions
- Keep changes within the lane's allowed-files scope: `src/**`, `test/**`, `README.md`, `package.json`.
- Small, focused edits. No new dependencies without a clear reason.

## Deployment / push
- None. A human reviews the local branch and pushes by hand if ever needed.
