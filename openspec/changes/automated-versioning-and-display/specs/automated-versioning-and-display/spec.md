## ADDED Requirements

### Requirement: Conventional Commits SemVer Calculation
The repository SHALL provide a version bump utility (`scripts/bump-version.mjs`) that inspects Git commits since the latest `v*.*.*` tag and computes the next Semantic Version according to Conventional Commits 1.0.0.

#### Scenario: Feature commit triggers minor bump
- **WHEN** commits since the latest tag include at least one `feat:` or `feat(scope):` commit and no breaking changes
- **THEN** the calculated bump level SHALL be `minor` (e.g., `1.5.0` -> `1.6.0`)

#### Scenario: Fix, perf, or revert commit triggers patch bump
- **WHEN** commits since the latest tag include `fix:`, `perf:`, or `revert:` and no `feat:` or breaking changes
- **THEN** the calculated bump level SHALL be `patch` (e.g., `1.5.0` -> `1.5.1`)

#### Scenario: Breaking change triggers major bump
- **WHEN** any commit since the latest tag has `!` before `:` (e.g., `feat!:`) or contains `BREAKING CHANGE:` / `BREAKING-CHANGE:` in its body
- **THEN** the calculated bump level SHALL be `major` (e.g., `1.5.0` -> `2.0.0`)

#### Scenario: Non-releasing commit types skip bump
- **WHEN** commits since the latest tag contain only `docs:`, `chore:`, `ci:`, `style:`, `refactor:`, `test:`, or `build:` without breaking changes
- **THEN** the calculated bump level SHALL be `none` and no version bump or tag SHALL be created

### Requirement: Automated Release & Deploy Pipeline on Main
The GitHub Actions workflow (`.github/workflows/deploy.yml`) SHALL automatically test, bump version when warranted, update `package.json`, `package-lock.json`, and `CHANGELOG.md`, build the playground with the new version, push the `[skip ci]` release commit and Git tag, create a GitHub Release, and deploy to GitHub Pages.

#### Scenario: Push with feat or fix lands on main
- **WHEN** a commit with `feat:` or `fix:` is pushed to `main`
- **THEN** the workflow SHALL run unit tests before bumping
- **THEN** the workflow SHALL bump `package.json`, `package-lock.json`, and prepend a dated section to `CHANGELOG.md`
- **THEN** the workflow SHALL build the playground using the newly bumped version
- **THEN** the workflow SHALL commit the release files with `[skip ci]`, create and push tag `vX.Y.Z`, create a GitHub Release, and deploy `dist-playground` to `gh-pages`

#### Scenario: Automated release commit does not re-trigger CI
- **WHEN** the workflow pushes the `chore(release): vX.Y.Z [skip ci]` commit to `main`
- **THEN** the workflow SHALL NOT trigger an infinite CI loop

### Requirement: Dynamic Version Display in Playground UI
The playground SHALL source its application version dynamically from `package.json` at build time (`__APP_VERSION__`) and display it both at the bottom of the toolbox column and inside the About modal.

#### Scenario: Display version badge at base of toolbox
- **WHEN** the playground loads
- **THEN** a subtle monospace badge showing `v<version>` SHALL be anchored at the bottom of `.toolbox-panel`
- **WHEN** the user clicks the version badge
- **THEN** the About modal (`#about-modal`) SHALL open

#### Scenario: Display localized dynamic version in About modal
- **WHEN** the user views the About modal in PT-BR or EN
- **THEN** `#about-version-tag` SHALL display `"Versão <version>"` in PT-BR and `"Version <version>"` in EN using the live `package.json` version (with no hardcoded version number)

### Requirement: Conventional Commit Workspace Skill
The repository SHALL include a local workspace skill at `.agent/skills/conventional-commit/SKILL.md` instructing the assistant to inspect diffs, classify changes under Conventional Commits 1.0.0, indicate the resulting SemVer impact, and create clean standardized commits.

#### Scenario: User requests a commit
- **WHEN** the user asks to commit changes or invokes the `conventional-commit` skill
- **THEN** the skill SHALL guide the agent to format the commit message as `<type>[optional scope][!]: <description>` and report whether it will trigger a `MAJOR`, `MINOR`, `PATCH`, or no release bump on `main`
