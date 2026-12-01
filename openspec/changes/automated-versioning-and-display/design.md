## Context

Neko Model deploys its playground automatically to GitHub Pages via `.github/workflows/deploy.yml` whenever commits land on `main`. Previously, versioning was manual (Git tags up to `v1.5.0` existed, while `package.json` remained at `1.0.0` and the About modal hardcoded `1.2.0`). The user selected **B2**: direct automated SemVer bumping on pushes to `main` based on Conventional Commits (without requiring manual merges of Release PRs), displaying the live version at the base of the toolbox column, and bundling a local `conventional-commit` skill to enforce commit conventions.

## Goals / Non-Goals

**Goals:**
- Keep `package.json`, `package-lock.json`, Git tags (`vX.Y.Z`), `CHANGELOG.md`, GitHub Releases, and the live playground UI version 100% synchronized automatically on every push to `main`.
- Zero extra third-party runtime/dev npm dependencies for releasing (use a lightweight, unit-tested Node ESM script `scripts/bump-version.mjs` + native `gh` CLI in GitHub Actions).
- Prevent infinite CI loops using `[skip ci]` in automated release commits and explicit commit-message guards.
- Avoid version regressions or tag collisions by using `max(package.json version, latest v*.*.* git tag)` as the base version (starting from `1.5.0`).
- Display a clean, clickable `vX.Y.Z` version badge at the bottom of `.toolbox-panel` that opens the About modal, and render `#about-version-tag` dynamically in PT-BR and EN.
- Provide `.agent/skills/conventional-commit/SKILL.md` to guide commit creation with Conventional Commits 1.0.0 rules and SemVer bump previews.

**Non-Goals:**
- Publishing to the public npm registry (can be added later as an optional workflow step).
- Requiring Pull Requests to cut releases (explicitly opted for direct push auto-bump on `main`).

## Decisions

### Decision 1: Self-Contained Conventional Commits Script (`scripts/bump-version.mjs`)
- **Choice**: Implement a zero-dependency Node ESM script with exported pure functions (`parseConventionalCommit`, `determineBumpLevel`, `incrementSemver`, `compareSemver`, `formatChangelogSection`) plus CLI execution (`--apply`, `--dry-run`, `--github-output`).
- **Rationale**:
  - Avoids heavyweight toolchains (`semantic-release` installs 150+ packages and often breaks across Node/ESM upgrades).
  - Directly testable via Vitest in milliseconds.
  - Parses commits between the latest `v*.*.*` tag and `HEAD` using `git log --format="%H%x1f%s%x1f%b%x1e"`.
  - Mapping rules (Conventional Commits 1.0.0):
    - `BREAKING CHANGE:` / `BREAKING-CHANGE:` in body or `!` before `:` ➔ `major`
    - `feat` ➔ `minor`
    - `fix`, `perf`, `revert` ➔ `patch`
    - `docs`, `chore`, `ci`, `style`, `refactor`, `test`, `build` ➔ `none` (no release bump, deploy still proceeds)
  - Uses `npm version <newVersion> --no-git-tag-version` (or synchronized JSON write) to update both `package.json` and `package-lock.json`.

### Decision 2: CI/CD Execution Order in `.github/workflows/deploy.yml`
- **Choice**:
  1. Skip if commit message contains `[skip ci]` (native GitHub Actions behavior).
  2. `actions/checkout@v4` with `fetch-depth: 0` (full history/tags).
  3. `actions/setup-node@v4` (Node 20) + `npm ci` + `npm test` (fail fast before mutating version/git).
  4. Run `node scripts/bump-version.mjs --apply --github-output "$GITHUB_OUTPUT" --notes-file release-notes.md`.
  5. Run `npm run build` (Vite bakes the newly updated `package.json` version into `__APP_VERSION__`).
  6. If `bumped == 'true'`: commit `package.json`, `package-lock.json`, `CHANGELOG.md` as `github-actions[bot]` with `chore(release): v<version> [skip ci]`, tag `v<version>`, push `origin main --follow-tags`, and run `gh release create`.
  7. Deploy `dist-playground` to `gh-pages`.
- **Rationale**: Running tests first prevents bad releases; running `npm run build` after bumping guarantees the deployed GitHub Pages bundle displays the exact newly cut version immediately.

### Decision 3: Build-Time Version Injection via Vite `define`
- **Choice**: Read `package.json` inside `vite.playground.config.ts` (and `vite.config.ts`) and inject `__APP_VERSION__: JSON.stringify(pkg.version)`. Update `"dev"` script in `package.json` to `"vite --config vite.playground.config.ts"` so local dev and production build share identical config.
- **Rationale**: Avoids bundling the entire `package.json` metadata into client JS while keeping a single source of truth. Declare `declare const __APP_VERSION__: string;` in `playground/vite-env.d.ts` for strict TypeScript support.

### Decision 4: Toolbox Footer Version Badge & About Modal Sync
- **Choice**: Add `<button id="toolbox-version-badge" class="toolbox-version-btn">` inside `.toolbox-panel` anchored at the bottom via `margin-top: auto`. Clicking it calls `openAboutModal()`. Update `applyI18n()` to render `${aT.versionPrefix} ${APP_VERSION}` (e.g., `"Versão 1.5.0"` / `"Version 1.5.0"`) inside `#about-version-tag` and `v${APP_VERSION}` inside `#toolbox-version-badge`.
- **Rationale**: Fits cleanly within the `88px` toolbox width without cluttering the top header, provides instant version visibility, and gives a natural shortcut to the About modal.

### Decision 5: Workspace Skill for Conventional Commits
- **Choice**: Create `.agent/skills/conventional-commit/SKILL.md` with clear frontmatter and instructions covering commit inspection, Conventional Commits 1.0.0 types/scopes, SemVer impact preview, and git execution.
- **Rationale**: Keeps the commit workflow consistent across sessions so automated version bumps behave predictably every time.

## Risks / Trade-offs

- **Risk**: Protected `main` branch rules on GitHub could block `github-actions[bot]` from pushing the release commit directly.
  - **Mitigation**: Document in the workflow/summary that `main` needs `contents: write` (already set in `deploy.yml`) and must allow GitHub Actions pushes if branch protection is enabled.
- **Risk**: `git log` commit formatting containing special characters.
  - **Mitigation**: Use ASCII record/unit separators (`%x1e` / `%x1f`) in `git log` so multiline commit bodies and special punctuation parse cleanly.
