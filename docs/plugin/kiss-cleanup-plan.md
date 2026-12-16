# Archived KISS cleanup plan

This records a completed cleanup. Its WordPress requirements, implementation notes and commands describe that earlier build. Use the [current guide](../../README.md) for new work.

## Contract

- Target new installations only, with the existing WordPress 6.9+ requirement.
- Remove verified dead paths and duplicated ownership rather than add abstractions.
- Preserve the current authoring, rendering, accessibility, and interaction behavior.
- Preserve the existing staged changes; do not stage, commit, or rewrite them.
- Three independent plan checks are required before implementation. They provide
  evidence, not a guarantee of 100% accuracy.

## Implementation

1. **One coverage audit after compilation.** Remove `audit:class-coverage` only
   from `lint:all`. Retain the standalone command and the audits at the end of
   `build` and `build:ci`, along with all regression checks.
2. **One owner of parent column styling.** Remove the manual parent-style notice
   and button from `WidthControls`, its dispatch, and the parent selector/props
   in `BlockEdit`. Keep the automatic effect in `block-enhancements.js`, width
   controls, attributes, presets, and styles.
3. **Register only active enhancements.** Remove the empty heading, list,
   list-item, and buttons enhancement entries and their `ALLOWED_BLOCKS` names.
   Do not unregister the WordPress blocks or the separate core behavior filters.
   Remove disabled configuration stubs without re-enabling any controls.
4. **Keep only consumed option-map branches.** Retain `display`, `position`, and
   `zindex`; remove the nine unread map branches and their unused import. Keep
   raw option datasets, generated tokens, span-format selectors, and CSS utilities.
5. **Remove legacy-only attribute support.** Delete Content Wrapper's
   `legacyClassOptions` and the matching schema/class-generation branches.
   Replace the unused no-configuration spacing fallback in `generateAttributes`
   with an empty-object default. Keep current configured attributes and validation.
6. **Remove equivalent carousel editor states.** Delete the child-count selector,
   show/hide scrollbar helper classes, and duplicate show-class SCSS. Keep the
   unconditional scrolling styles, preview slide class, IDs, and saved markup.
7. **Use the supported Interactivity API directly.** Replace the accordion's
   namespace/Reflect compatibility shim with named imports, including
   `withSyncEvent`. Keep the actual event wrappers and keyboard behavior.
8. **Register compiled custom blocks only.** Remove the `src/blocks` fallback
   and its path-resolver closure. Use the existing build directory directly in
   the block catalog. Keep enablement, child registration, and metadata-existence
   guards. Source files remain build inputs, not a deployment fallback.
9. **Remove the unused executable packager.** Uninstall the `pkg` devDependency
   through npm and reconcile its lockfile. No new dependencies, retained-package
   upgrades, or package-version bump. Root lock metadata may be synchronized to
   the already-declared package version.
10. **Document the actual contract.** Update existing README, user/developer/build
    guidance, and release notes for built-only registration, automatic width
    styling, source-only linting, and removal of legacy-only attributes. Remove
    the four inactive enhancements from supported-block lists; make the README
    registration example use an active configuration such as `core/paragraph`.

## Explicit exclusions

- No modal getter/state refactor. Current reactive timing is not a mechanical deletion.
- No removal of playback intent, cancellation, visibility, transition, focus,
  stable-ID, repeated-initialization, or unknown span-data preservation safeguards.
- No token-value changes, theme-specific paths in committed files, raw catalog
  pruning, generic controllers, compatibility adapters, or new dependencies.
- No database changes, new test framework, or persistent test files.

## Three pre-implementation checks

1. **Consumer/deletion safety:** independently trace config, schema, UI, and CSS
   readers; confirm no current feature is removed along with obsolete plumbing.
2. **WordPress correctness:** independently verify supported APIs, block metadata,
   parent/child registration, keyboard wrappers, and current runtime boundaries.
3. **KISS and verification:** independently challenge unnecessary replacement
   helpers and verify clean-build, dependency-lock, and documentation acceptance.

Each check must return PASS or identify concrete corrections. Correct the plan
and recheck affected conclusions before implementation. Record the actual results
below rather than asserting certainty.

## Acceptance and evidence

- Current configured schemas/class output remain equivalent except for the two
  retired wrapper class attributes; removed empty extensions contributed neither.
- The live token map contains exactly the three consumed families.
- Column parent styling still follows child widths automatically.
- Compiled carousel scrollbar declarations and saved markup retain their behavior.
- Accordion keyboard actions still use `withSyncEvent`.
- Every custom parent/child registration resolves to the same compiled path as a
  complete build did previously; missing artifacts never select raw source.
- `pkg` and its exclusively unused lock entries are removed. Retained dependency
  versions/resolution/integrity are unchanged; investigate unrelated npm changes.
- Run existing lint and targeted non-writing probes. Run `npm run regression:gate`
  with `build/` absent, using the existing rimraf tool for generated-output cleanup,
  to prove the gate can produce its own artifacts. Do not weaken remaining checks
  if another pre-build dependency is discovered.
- Verify token payloads are unchanged using the configured token source. Do not
  hand-edit generated outputs.
- Review the complete task diff, dependency changes, documentation, and staging
  preservation. Report all gate/bundle/length warnings and live-test limitations.

## Review and completion record

- **Check 1: PASS — consumer/deletion safety.** Config, attribute, UI, option-map,
  and carousel CSS readers were traced. The removed paths have no required
  current consumer under the new-installation contract.
- **Check 2: PASS — WordPress correctness.** WordPress 6.9 named exports,
  metadata-based parent/child registration, configured schemas, and protected
  keyboard/runtime boundaries were verified against source.
- **Check 3: PASS — KISS and verification.** Remaining pre-build checks do not
  require compiled assets. Its documentation correction was incorporated into
  item 10: update inactive block inventories and the README example as well.

All three checks passed before implementation. The decision checkpoint also
favored removing the duplicate pre-build audit rather than adding an audit
wrapper or retaining duplicate scans.

### Implementation acceptance — completed 2026-10-17

- Independent implemented-code review: **PASS**, with no must-fix finding.
- Configured-schema/class probes: **PASS** for all 14 active configurations and
  42 default/populated/cleared output cases. Only the two retired wrapper
  attributes were removed. The three remaining map families have identical
  filtered option values to the pre-implementation baseline.
- Automatic column-style probes: **PASS** for explicit, responsive, auto,
  clearing, reparenting, and reversed store changes, preserving unrelated parent
  classes. Independent list, media, and modal attribute filters remain active.
  These exercised the actual source with isolated hook/store stubs.
- Carousel probes: **PASS** for isolated browser fixtures with 0, 1, and 4 slides
  in idle/hover/focus/restored states. Computed styles, sizing, and scrolling
  matched; in-memory compiled CSS differs only by the removed duplicate rule.
- Accordion source comparison: **PASS**; the runtime body is unchanged beyond
  newline normalization, and both synchronous event wrappers remain.
- Dependency verification: **PASS**; npm removed 57 lock entries exclusively
  reachable through `pkg`, none reachable from retained root dependencies.
  Every retained entry is unchanged. Only root lock version metadata was also
  synchronized to the existing package version, 1.3.1.
- Clean-build `npm run regression:gate`: **PASS_WITH_WARNINGS**, starting after
  removing only ignored generated `build/` output with the existing rimraf tool.
  Source lint/core checks passed before compilation; the post-build audit ran
  once and validated 265 tokens, skipping 66 unavailable-breakpoint tokens.
- Actual PHP registration-function probes with isolated WordPress API stubs:
  **PASS**, registering 15 parent/child blocks with compiled metadata, zero
  without `build/`, and 15 after the gate rebuilt it. The catalog, enablement
  sanitization, metadata version, and missing-artifact guards were preserved.
- Staged-diff and generated-token payload SHA-256 checks: **PASS**. Existing
  staged work is byte-identical; all three token payloads are unchanged.
- Complete task-diff and lockfile-invariant review: **PASS**. No new runtime
  abstraction, compatibility adapter, dependency, or persistent test file added.

### Warnings and limits

- Webpack reports editor `index.js` at 500 KiB and the combined entrypoint at
  557 KiB, above its recommended size limits.
- The regression check reports four existing length warnings: the audit script
  (479 lines), carousel initializer (237), accordion item editor (232), and media
  controls (225). No duplicate-code failure was reported.
- Full WordPress editor save/reload, activation, and theme-cascade integration
  were not exercised because the local database is unavailable. Isolated source,
  API-stub, and browser probes do not replace those live integration checks.
