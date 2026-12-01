## 1. Version Baseline & Build Injection

- [x] 1.1 Synchronize `package.json` (and `package-lock.json`) base version to `1.5.0` to match existing `v1.5.0` tag
- [x] 1.2 Inject `__APP_VERSION__` from `package.json` in `vite.playground.config.ts` and `vite.config.ts`, update `dev` script to use `vite.playground.config.ts`, and add `playground/vite-env.d.ts`

## 2. Automated Conventional Commits Versioning & CI/CD

- [x] 2.1 Implement `scripts/bump-version.mjs` with Conventional Commits 1.0.0 parsing, SemVer calculation, `package.json`/`package-lock.json` update, `CHANGELOG.md` generation, and GitHub Actions output support
- [x] 2.2 Add unit tests (`scripts/bump-version.test.ts`) verifying commit parsing, SemVer bump rules, semver comparison, and changelog formatting
- [x] 2.3 Update `.github/workflows/deploy.yml` to checkout full history (`fetch-depth: 0`), run tests, bump version on `main`, build with new version, commit `[skip ci]` + tag + GitHub Release when bumped, and deploy to `gh-pages`

## 3. Playground Version Display

- [x] 3.1 Add clickable `#toolbox-version-badge` footer button to `.toolbox-panel` in `playground/index.html` and style it in `playground/style.css`
- [x] 3.2 Update `playground/i18n.ts` and `playground/app.ts` to populate `#toolbox-version-badge` (`v<version>`) and `#about-version-tag` (`Versão <version>` / `Version <version>`) dynamically from `__APP_VERSION__` and open About modal on badge click

## 4. Conventional Commit Workspace Skill

- [x] 4.1 Create `.agent/skills/conventional-commit/SKILL.md` documenting Conventional Commits 1.0.0 workflow, project scopes, SemVer impact preview, and git commit execution guidelines

## 5. Verification & Testing

- [x] 5.1 Run `scripts/bump-version.mjs --dry-run` locally to verify detection against real repository history
- [x] 5.2 Run full build (`npm run build`) and automated test suite (`npm test`) and verify all tests pass
