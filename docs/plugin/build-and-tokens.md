# Build and Tokens

## Main Scripts

- `npm run tokens`: generate token artifacts using source fallback order.
- `npm run tokens:site`: generate tokens from the configured theme source, using the same fallback order as `tokens`.
- `npm run tokens:ci`: site-token generation with CI failure if missing source.
- `npm run build`: run `tokens:site`, compile assets, remove style-entry JS stubs, run class coverage audit.
- `npm run build:ci`: CI-safe build/token pipeline.
- `npm run start`: watch mode (runs `tokens:site` first).
- `npm run prune:style-stubs`: remove the JavaScript stubs for the style-only entries, including the Mobile and Tablet bundles.
- `npm run audit:class-coverage`: fail if selectable/supported classes lack CSS coverage or enqueue-family detection.
- `npm run lint:js`: generate the imported token files before ESLint resolves modules, including on a clean checkout.
- `npm run lint:all`: run JavaScript and other source checks plus core regression checks without requiring compiled CSS.

`npm run regression:gate` can start without `build/`: it lints source, builds
assets, audits their class coverage, and runs plugin-wide regression checks.
The artifact coverage audit runs once, after compilation. `build:ci` also keeps
its post-build audit, and the standalone audit remains available for existing
artifacts. Do not replace these checks with a missing-artifact skip wrapper.

Custom blocks register only from compiled metadata in `build/blocks/`. Source
files are build inputs, not a fallback for incomplete release packages.
`npm run plugin-zip` checks the PHP plugin header, `readme.txt` stable tag,
`README.md` current version and both root versions in `package-lock.json`
against `package.json`. It then runs `npm run build` and packages the files
matched by the `files` patterns in `package.json` under the plugin slug.
Keep the numbered JavaScript chunks and block-level RTL styles. Only
`data/class-families.json` is read from `data/` at runtime.

## Reproducible builds

A clean checkout with no theme configured uses `data/style-tokens.default.json`.
Run `npm ci` and `npm run build` to recreate the generated files listed below.
Git ignores those outputs so building for a site cannot change the checked-in defaults.
Commit changes to the inputs or generator instead. Rebuild after switching themes.

Run one command that generates tokens at a time per checkout. Builds, `lint:js`,
`lint:all` and `regression:gate` write the same token files. A second shell with a
different theme can replace a watcher's inputs. Stop the watcher before linting,
building or packaging. Use separate checkouts for simultaneous builds.

## Token Source Order

Token generation resolves `theme.json` from:

1. `--theme-json-path`
2. Exported `FS_THEME_JSON_PATH` (shell or CI)
3. `FS_THEME_JSON_PATH` from the plugin-root `.env`
4. local plugin `theme.json`
5. `data/style-tokens.default.json` fallback

Copy `.env.example` to `.env` in the plugin root, next to `package.json`, and set
`FS_THEME_JSON_PATH` to the active theme's `theme.json`. Relative paths resolve
from that directory. The token generator loads this optional file using Node's
native loader (Node 20.12+), without replacing existing shell/CI values. The real
`.env` is already ignored by Git; do not commit machine-specific paths or secrets.

This file configures plugin token generation, not WordPress/PHP runtime settings.
The build scripts do not hardcode a theme directory, and the Node generator does
not query WordPress to discover the active theme. Shell exports remain supported,
for example in PowerShell:

```powershell
$env:FS_THEME_JSON_PATH = 'C:\path\to\active-theme\theme.json'
npm run build
```

The same environment variable is honored by `start`, `build:ci`, and
`regression:gate`. CI requires a readable configured or plugin-local theme
source; it does not silently use bundled defaults. Ordinary builds retain the
documented default-token fallback. Generated source comments use portable
labels rather than embedding theme names or developer filesystem paths.

## Theme Fields Consumed

[Theme configuration](theme-configuration.md) covers the [complete example](../../examples/theme.json). WordPress reads `settings.viewport` from the active theme. The generator reads the following settings.

- `settings.spacing.spacingSizes`
- `settings.spacing.spacingScale`
- `settings.custom.framework.blockControls`
- `settings.custom.framework.utilities`
- `settings.custom.framework.spacingScale`
- `settings.custom.framework.optionSets`
- `settings.custom.framework.breakpoints`
- `settings.custom.framework.containerMaxWidths`
- `settings.custom.framework.containerPaddingX`

## Spacing Rules

- If `spacingSizes` exists and has values, only those slugs are generated.
- If `spacingSizes` is missing/empty, fallback order is:
  - `settings.spacing.spacingScale`
  - `settings.custom.framework.spacingScale` (legacy)
  - `data/style-tokens.default.json`
- Include slug `0` if you need explicit zero utility classes (for example `fs-padding-0`, `fs-margin-0`).

## Key Files

- Token generator: `scripts/generate-style-tokens.mjs`
- Fallback tokens: `data/style-tokens.default.json`
- Build config: `webpack.config.js`
- Generated artifacts:
  - `src/config/generated/**`
  - `src/styles/generated/**`
  - `data/utility-classes/generated-spacing-options.js`
  - `build/**`
