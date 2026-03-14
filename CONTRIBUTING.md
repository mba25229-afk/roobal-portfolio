# Contributing Guide

## Version Control & Commit Convention

This project follows **[Conventional Commits](https://www.conventionalcommits.org/)** and **[Semantic Versioning](https://semver.org/)**.

---

## Commit Message Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer(s)]
```

### Rules
- **type** and **subject** must be lowercase
- **subject** must not end with a period
- **header** must not exceed 100 characters
- **body** and **footer** must have a blank line before them

### Commit Types & Version Impact

| Type       | Description                                      | Version Bump |
|------------|--------------------------------------------------|-------------|
| `feat`     | New feature or capability                        | MINOR        |
| `fix`      | Bug fix                                          | PATCH        |
| `perf`     | Performance improvement                          | PATCH        |
| `refactor` | Code change that is not a fix or feature         | none         |
| `docs`     | Documentation only                               | none         |
| `style`    | Formatting, whitespace (no logic change)         | none         |
| `test`     | Adding or correcting tests                       | none         |
| `build`    | Build system or dependency changes               | none         |
| `ci`       | CI/CD configuration                              | none         |
| `chore`    | Maintenance tasks, hidden from changelog         | none         |
| `revert`   | Reverts a previous commit                        | none         |

### Breaking Changes → MAJOR bump

Add `BREAKING CHANGE:` in the footer, or append `!` after the type:

```
feat!: redesign entire layout

BREAKING CHANGE: removes all previous CSS class names
```

### Examples

```
feat(hero): add animated typing effect to headline

fix(navbar): resolve scroll offset on mobile safari

perf(projects): lazy-load project images below the fold

docs(contributing): add scope guidelines

chore(deps): bump framer-motion from 12.35 to 12.36
```

---

## Versioning & Releasing

Versions follow `MAJOR.MINOR.PATCH` (e.g. `v1.2.3`).

### How to cut a release

```bash
# Auto-detect version bump from commits since last tag
npm run release

# Force a specific bump
npm run release:patch   # v1.0.0 → v1.0.1
npm run release:minor   # v1.0.0 → v1.1.0
npm run release:major   # v1.0.0 → v2.0.0
```

This will:
1. Bump `version` in `package.json`
2. Update `CHANGELOG.md` with all commits since the last tag
3. Create a git commit: `chore(release): vX.Y.Z`
4. Create a git tag: `vX.Y.Z`

Then push the tag to trigger the GitHub Release workflow:

```bash
git push --follow-tags origin main
```

---

## Branch Strategy

| Branch          | Purpose                                     |
|-----------------|---------------------------------------------|
| `main`          | Production — protected, only merges via PR  |
| `feat/<name>`   | New features                                |
| `fix/<name>`    | Bug fixes                                   |
| `refactor/<name>` | Refactoring work                          |
| `docs/<name>`   | Documentation updates                       |
| `ci/<name>`     | CI/CD changes                               |
| `release/vX.Y.Z` | Optional release staging branch           |

---

## Git Hooks (enforced automatically via Husky)

| Hook          | What it does                                           |
|---------------|--------------------------------------------------------|
| `pre-commit`  | Runs `lint-staged` — lints staged `.ts/.tsx/.js` files |
| `commit-msg`  | Runs `commitlint` — rejects non-conventional messages  |

---

## CI Checks (GitHub Actions)

Every push and PR runs:

1. **Lint** — `npm run lint`
2. **Type Check** — `npm run type-check`
3. **Build** — `npm run build`
4. **Commit Message Lint** — validates all commits in a PR against Conventional Commits

Pushing a `v*.*.*` tag triggers:
- **GitHub Release** creation with auto-extracted CHANGELOG notes
