---
name: conventional-commit
description: Creates Git commits strictly following Conventional Commits 1.0.0 so automated SemVer versioning, CHANGELOG.md generation, and GitHub Releases work accurately on main. Use whenever the user asks to commit changes, stage and commit, or prepare a commit message.
license: MIT
metadata:
  author: neko-model
  version: "1.0"
---

Create clean, well-scoped Git commits strictly adhering to **Conventional Commits 1.0.0** so that `.github/workflows/deploy.yml` and `scripts/bump-version.mjs` calculate the exact Semantic Version bump automatically when commits reach `main`.

---

## SemVer Impact Rules (Used by CI)

The automated release script (`scripts/bump-version.mjs`) determines the version bump from commits since the latest `v*.*.*` tag:

| Commit Type / Syntax | SemVer Bump | Appears in CHANGELOG? | When to Use |
| :--- | :--- | :--- | :--- |
| `<type>!:` or `BREAKING CHANGE:` footer | **MAJOR** (`X+1.0.0`) | Yes (`BREAKING CHANGES`) | Breaking DSL syntax changes, breaking public API changes |
| `feat:` / `feat(scope):` | **MINOR** (`X.Y+1.0`) | Yes (`Features`) | New user-facing feature, UI capability, DSL construct, export option |
| `fix:` / `fix(scope):` | **PATCH** (`X.Y.Z+1`) | Yes (`Bug Fixes`) | Bug fix in parser, layout, renderer, serializer, or playground |
| `perf:` / `perf(scope):` | **PATCH** (`X.Y.Z+1`) | Yes (`Performance Improvements`) | Performance optimization without changing behavior |
| `revert:` | **PATCH** (`X.Y.Z+1`) | Yes (`Reverts`) | Reverting a previous commit |
| `docs:` | None | No | Documentation updates (`README.md`, `README_en.md`, guides) |
| `refactor:` | None | No | Internal code restructuring with no behavior change |
| `style:` | None | No | Formatting, CSS polish without functional change |
| `test:` | None | No | Adding or updating unit tests |
| `chore:` | None | No | Maintenance, OpenSpec artifacts, dependencies, tooling |
| `ci:` | None | No | GitHub Actions workflows, release scripts |
| `build:` | None | No | Vite/TypeScript build configuration changes |

> **Important:** Never manually edit `package.json` version for normal feature/fix commits — let CI on `main` bump it automatically based on your Conventional Commit type. Never add `[skip ci]` unless you intentionally want to skip tests, release bump, and GitHub Pages deploy.

---

## Common Scopes in `neko-model`

Use a short, lowercase scope when changes are clearly localized (omit scope if the change spans multiple areas):

- `playground` — UI, canvas interactions, toolbar, menus, modals, i18n
- `parser` — DSL lexer/parser (`src/parser.ts`)
- `layout` — Dagre/radial layout engine (`src/layout.ts`)
- `renderer` — SVG generation and themes (`src/renderer.ts`)
- `serializer` — AST-to-DSL serializer (`src/serializer.ts`)
- `ci` — GitHub Actions & release automation (`.github/workflows/`, `scripts/`)
- `openspec` — OpenSpec proposals, designs, specs, tasks
- `skills` — Agent skills under `.agent/skills/`

---

## Step-by-Step Workflow

1. **Inspect Working Tree**
   Run:
   ```powershell
   git status -s
   git diff --stat
   ```
   Review staged and unstaged changes (read diffs for modified files if needed to accurately summarize intent).

2. **Check for Unrelated Changes / Logical Grouping**
   - Avoid mixing unrelated concerns into a single commit if they belong to different OpenSpec changes or different SemVer impacts (e.g., an unrelated `feat` and a separate `fix`).
   - If multiple distinct logical changes exist, group them into separate atomic Conventional Commits (or ask the user if unclear).
   - Never stage scratch files, temporary artifacts, secrets, or generated build outputs ignored by `.gitignore`.

3. **Verify Health (When Code Changed)**
   If TypeScript/JS/CSS/HTML or scripts changed and tests/build haven't just been run in the current turn:
   ```powershell
   npm test
   ```
   Do not commit broken tests.

4. **Craft the Commit Message**
   Format:
   ```text
   <type>[optional (scope)][optional !]: <imperative lowercase summary>

   [optional body explaining why / key details]

   [optional BREAKING CHANGE: description]
   ```

   **Message Rules:**
   - Write the subject line in **English**, imperative mood, lowercase start, no trailing period, ideally <= 72 characters.
   - Match the project's existing history style (e.g., `feat(playground): add canvas viewport modes and fix drag cursor sync`, `fix(layout): prevent attribute overlap on weak entities`).
   - If the change breaks backward compatibility, add `!` before `:` AND include a `BREAKING CHANGE: <details>` footer.

5. **Stage & Commit**
   Stage the relevant files explicitly (`git add <paths>`) and commit:
   ```powershell
   git commit -m "<subject>"
   ```
   (Use multiple `-m` flags or a commit message file when including a body/footer.)

6. **Report Clearly to the User**
   After committing, report:
   - Commit hash (`git log -1 --oneline`)
   - Commit message used
   - Expected SemVer impact when pushed to `main` (e.g., `MINOR -> v1.6.0`, `PATCH -> v1.5.1`, `MAJOR -> v2.0.0`, or `No version bump`).
   - Do **not** run `git push` unless the user explicitly asked to push.
