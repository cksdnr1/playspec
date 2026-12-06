# Independent reviewer sessions

User requirement: every PlaySpec validation, verification, final review and PR review must use a session separate from the author/editor. Self-review is supplemental. If no reviewer is available, validation stays pending. Changed artifacts require independent re-review before advancement.

## Change

- All seven bundled workflows carry the requirement in their global rules; the six workflows with evaluation rules no longer permit author self-review to satisfy validation.
- The shared core render path includes the policy for CLI/MCP prompts, including custom and older installed workflows. Gated MCP execution rules repeat the same boundary.
- Reviewer handoff includes requirements, exact target revision/artifact hashes, repository evidence and declared rubric. Record the actual reviewer session, findings, blockers, verdict and verification limits in existing report evidence or linked findings. Reviewers keep evaluated inputs read-only; authors resolve findings.
- Report schema, gate results, thresholds, routing and legacy compatibility are unchanged. The engine cannot authenticate identities, start a reviewer session or prove independence. `--with-review` remains record generation rather than independent reviewer execution.

## Independent code review

Author/editor: root. Reviewer: `/root/playspec_independent_review`, separate session with `fork_turns=none`.

Reviewed source commit: `a92c7b83a8996957049e5865d6980b180db093b7`, base `ce90077`.
Verdict: **approved**, no actionable findings. Independent reviewer ran three related integration files, **17 tests passed**, and `git diff --check` passed. The 24 changed files' raw SHA-256 manifest digest is `d8ca8c36eba7ee12497b3532563d4ec18dd67d3ebe801c9b9893b3b4be798fa6`.

The reviewer checked core rendering, gated MCP guidance, bundled rules, tests and docs without modifying artifacts or task/PR state. Code approval is distinct from build/deployment and the full-suite environment limitation below.

## Execution evidence

Author-run checks:

- Focused integration suite: **31/31 passed** across independent-review policy, bundled prompt contracts, MCP guided execution and prompt-eval fixtures.
- `npm run build`: **passed**; compiled CLI/MCP core and all **13** bundled rule files match current source. Global CLI/MCP wiring already points to this checkout's `dist`.
- Fresh globally wired MCP stdio connection against a disposable workspace: **passed**. `playspec_render_next_prompt` exposes the independent-review policy and validation rules and does not advance task state. The test connection was closed and only its disposable fixture removed.
- Unfiltered `npm test` on Node **26.14.0**: **818 passed, 1 failed / 819** across 57 files. The failure is `routing.test.ts:540`, which expects empty CLI stderr but receives `DEP0205: module.register() is deprecated; use module.registerHooks()` from the tsx loader. CLI exit is 0.
- The same test on clean pre-change commit `ce90077`, independently built in a detached baseline worktree, reproduces the same warning failure. This is a pre-existing environment failure, not a passing full suite or a regression attributed to this change.
- Diagnostic rerun with only `NODE_OPTIONS=--disable-warning=DEP0205` for the routing test process: **30/30 passed**. This does not replace or relabel the unfiltered full-suite result. No product dependency or test assertion was changed to hide it.

Additional independent verification by the same separate reviewer reproduced the identical baseline/target Node 26 DEP0205 routing failure and confirmed the targeted 30/30 diagnostic pass. The reviewer classified it as a nonblocking pre-existing environment failure and retained the unfiltered full-suite failure limitation. The reviewer also verified installed project rules 13 files + user rules 2 files, updater applied/no-conflict reports and backups, and source/dist rules/core consistency. The build command/full 819-test run and global-wrapper smoke were not independently rerun.

## Installed workflow refresh

After reviewing updater previews and installed copies, refreshed only `templates/rules/global_rules.md` and, where present, `templates/rules/evaluation.md`: user-level mono-spec and the seven project-level workflows. All selected files had no conflicts, every update retained its automatic backup, and installed/bundled file hashes match. Unrelated customized authoring templates and current task IDs/phases were preserved. Existing user AGENTS Build/MCP notes and unrelated untracked task/issue data were not committed.

Already running MCP clients retain loaded modules; reconnect them to load the new core. The fresh global-wrapper connection was verified, but unrelated existing client processes were not killed or restarted. No package release, service deployment or merge was performed.
