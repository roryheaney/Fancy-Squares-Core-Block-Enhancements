# Fancy Squares Core Block Enhancements

The plugin extends core blocks and provides interactive blocks. Start with [the agent guide](../../AGENTS.md) for repository rules, generated paths and mandatory checks. The [README](../../README.md) lists requirements, supported blocks and documentation.

## Where to look

| Task | Serena memory | Main reference |
| --- | --- | --- |
| Register a block or add inspector controls | `mem:block-extensions-system` | [Developer guide](../../docs/plugin/developer-guide.md) |
| Generate theme utilities or edit spans | `mem:class-token-pipeline` | [Theme configuration](../../docs/plugin/theme-configuration.md) |
| Trace conditional styles or scripts | `mem:asset-enqueue-system` | [Frontend assets](../../docs/plugin/frontend-assets-and-classes.md) |
| Inspect PHP filters and gallery context | `mem:render-filters-system` | `inc/render-filters/` and `src/blocks/content-showcase/render.php` |
| Trace server state, keyboard handling or events | `mem:interactivity-api-blocks` | The block's `render.php`, `view.js` and README where available |

## Serena scope

`.serena/project.yml` enables TypeScript, PHP and SCSS in read-only mode. Generated paths are excluded from the index. If Intelephense reports an undefined WordPress function, check the target WordPress version and its core reference. The plugin does not bundle core stubs.
