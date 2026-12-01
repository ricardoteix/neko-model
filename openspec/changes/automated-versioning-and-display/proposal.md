## Why

`package.json` is currently stuck at version `1.0.0` even though the repository already has tags up to `v1.5.0`, and the playground displays a hardcoded `"1.2.0"` string in the About modal without exposing the active version on the main canvas UI. Automating Semantic Versioning on pushes to `main` via Conventional Commits, surfacing the live version at the base of the toolbox, and standardizing commits with a dedicated workspace skill ensures the published playground, package metadata, changelog, and GitHub Releases stay permanently synchronized.

## What Changes

- Synchronize `package.json` (and `package-lock.json`) base version to `1.5.0` to align with the existing `v1.5.0` Git tag.
- Add a self-contained, unit-tested Conventional Commits version bump & changelog script (`scripts/bump-version.mjs`) that determines SemVer increments (`MAJOR`, `MINOR`, `PATCH`, or none) from commits since the latest version tag and updates `package.json`, `package-lock.json`, and `CHANGELOG.md`.
- Update `.github/workflows/deploy.yml` to run tests, execute the automated Conventional Commits version bump on pushes to `main`, push the `[skip ci]` release commit + Git tag + GitHub Release when bumped, and build & deploy the playground with the updated version baked in.
- Inject `__APP_VERSION__` from `package.json` via Vite config (`vite.playground.config.ts` and `vite.config.ts`) and align `npm run dev` to use `vite.playground.config.ts`.
- Add a subtle, clickable version badge (`v1.5.0`) anchored at the bottom of the toolbox column (`.toolbox-panel`) that opens the About modal on click, and dynamically populate `#about-version-tag` in both PT-BR and EN.
- Create a workspace skill `.agent/skills/conventional-commit/SKILL.md` so commits created by the assistant automatically follow Conventional Commits 1.0.0 and preview their SemVer impact.

## Capabilities

### New Capabilities
- `automated-versioning-and-display`: Automated Conventional Commits SemVer bumping on `main` (direct push workflow with tag, changelog, and GitHub Release), dynamic UI version badge in the toolbox footer and About modal, and a local `conventional-commit` agent skill.

### Modified Capabilities
<!-- No existing core specs require delta modifications -->

## Impact

- CI/CD: `.github/workflows/deploy.yml`, new `scripts/bump-version.mjs`, and `CHANGELOG.md`.
- Build & Metadata: `package.json`, `package-lock.json`, `vite.playground.config.ts`, `vite.config.ts`.
- Playground UI: `playground/index.html`, `playground/style.css`, `playground/app.ts`, `playground/i18n.ts`, `playground/vite-env.d.ts`.
- Developer Workflow: `.agent/skills/conventional-commit/SKILL.md`.
- Tests: New unit tests covering Conventional Commits parsing, SemVer bump calculation, and changelog formatting (`src/versioning.test.ts` or `scripts/bump-version.test.ts`).
