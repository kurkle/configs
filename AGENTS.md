# Agent rules

## Commits and releases

- Commits follow Conventional Commits. `fix`, `feat` and `perf` publish a release and move the `v1`
  tag, which the CI of every consuming repository runs: use them when the package (including the
  root `biome.json`, `tsconfig.base.json`, `bin/` and `templates/`) or a shared workflow changes,
  otherwise `test`, `docs`, `chore`, `refactor`, `ci`. A change to a shared workflow reaches no
  repository without a release.
- A revert of an already released commit contributes a patch bump when it uses the subject
  `revert: <original subject>` and the body `This reverts commit <full sha>.` Use the full
  40-character hash, as `git revert` writes it in the body. The highest bump in the release batch
  determines the release: a revert alone publishes a patch release and moves `v1`, while a `feat`
  commit in the same batch makes it a minor release. If the original commit and its matching revert
  are in the same release batch, semantic-release ignores both when deciding the version bump.
- A breaking change publishes a major release, which moves a new major tag and leaves `@v1` callers
  behind: make one only when the issue asks for it, and mark it with a `BREAKING CHANGE:` footer. A
  `!` alone passes the commit hook but releases nothing: the release analyzer reads only the footer.
- Every commit message reaches the default branch and is a release trigger of its own: no
  "address review" commits, amend instead.
- Never write a bare `#123` in a commit body, because the release tooling reads it as an issue
  reference; write the full URL. `Closes #123` goes in the pull request body only.
- Never use `--no-verify`. The pre-commit hook runs the lint, typecheck, build, test and docs
  scripts that exist and may take minutes. An install with `--ignore-scripts` skips `prepare`, so
  enable the hooks with `git config core.hooksPath .githooks`.

## Code and workflows

- CI runs on Node 26 only, but the published bins must still run on Node 20 (`engines`).
- `sharp` and `png-to-ico` are optional peer dependencies, deliberately not installed here: tests
  pass fake renderers instead.
- `kurkle-build-cjs-types` writes progress to stderr: it runs inside `npm pack --json`, whose
  stdout `kurkle-check-package` parses as JSON.
- npm runs bins through symlinks, so an entry-point guard must compare real paths; comparing
  `process.argv[1]` directly makes the command exit successfully without doing anything.
- `.githooks/` and `templates/githooks/` hold the same hooks: change both.
- Keep `npx semantic-release` in the `release` job of `main-ci.yml`, not in a reusable workflow:
  npm trusted publishing is bound to the workflow file name.
- Keep `uses:` references on tags, not commit SHAs, deliberately: the floating `v1` tag is how a
  fix here reaches every repository.

## Writing

- All text is in English and written for a reader who knows nothing of the task.
