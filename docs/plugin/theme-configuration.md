# Configuring a theme

Start with [examples/theme.json](../../examples/theme.json) for WordPress 7.2. Copy the settings you want into your theme, keeping existing templates, styles and presets. The example and this guide stay in the repository. The ZIP ships the compiled plugin.

## Quick start

1. Use WordPress Dimensions and Layout for ordinary spacing and alignment. To add a utility picker to a block, edit `settings.custom.framework.blockControls`. To define a new CSS declaration, add it under `utilities` and enable `custom` on the target block.
2. Run the following commands in PowerShell from the plugin root. For production, change the path to the active theme's own `theme.json`. Use `npm run build` in place of `npm run plugin-zip` for local development.

```powershell
$env:FS_THEME_JSON_PATH = (Resolve-Path 'examples/theme.json').Path
npm run plugin-zip
Remove-Item Env:FS_THEME_JSON_PATH
```

3. Activate the matching theme and plugin. For plugin-supplied utility CSS, choose **Editor + front end** in the plugin settings. Select a Group block and open **Utility classes**. Leave **Show Values** off for labels or turn it on for CSS class names.
4. For a mobile-only change, open **View → Mobile**, turn on **Responsive styles**, then choose **Hide (mobile)** in **Display Classes** with labels shown. The saved class is `fs-display-mobile-none`. Use List View to reselect a hidden block. Clear the token in the same viewport to undo the override.

### When to rebuild

| Change | How it takes effect |
| --- | --- |
| Native palette, radius presets, block settings or default styles | WordPress reads the active theme at runtime. |
| `settings.viewport` | WordPress supplies the media queries for editor and front end at runtime. |
| Spacing sizes or scale | WordPress reads them at runtime. Rebuild to update the plugin's class choices, CSS and negative margin values. |
| `settings.custom.framework` | Rebuild and deploy the plugin. Its generator reads one file and does not merge a parent theme, variations or Site Editor changes. |

The build checks `--theme-json-path`, then `FS_THEME_JSON_PATH`, then a plugin-root `theme.json`, then [bundled defaults](../../data/style-tokens.default.json). The example is never picked up automatically. Rebuilding does not rewrite classes saved in existing posts. Keep slugs stable.

## WordPress settings

| Key | What the example demonstrates |
| --- | --- |
| `settings.layout.contentSize`, `wideSize` | Content and wide alignments of `46rem` and `80rem`. The plugin's constrained Columns widths use a separate map. |
| `settings.color.palette` | Ink, Paper, Ocean, Pine and Gold. The RichText span picker reads the palette. `fs-border-primary` can use Ocean through `--wp--preset--color--primary`. |
| `settings.border` | Color, width, style and radius tools. `radiusSizes` defines Small, Card and Pill for blocks with native radius support. Picture uses its own [radius options](#picture-borders-and-radii). |
| `settings.spacing` | Enable padding, margin and gap controls where supported. The example disables built-in spacing presets and supplies six explicit sizes. |
| `styles.spacing.blockGap` | Set the default block spacing to preset `30`. Setting `settings.spacing.blockGap` to `true` enables the tool. |
| `settings.blocks` | Native overrides use full names. `core/column` limits spacing to presets, and `core/paragraph` disables the custom color picker. These settings govern native controls. |

See the WordPress guides for [colors](https://developer.wordpress.org/themes/global-settings-and-styles/settings/color/), [spacing](https://developer.wordpress.org/themes/global-settings-and-styles/settings/spacing/) and [per-block settings](https://developer.wordpress.org/themes/global-settings-and-styles/settings/blocks/).

### Choose a spacing source

The generator uses the first available source below. Pick one per theme. When changing scales, update references in `styles.spacing.blockGap` and `utilities` as well.

1. `settings.spacing.spacingSizes` supplies named presets. The sample maps `0` to zero, `10` to `0.25rem`, `20` to `0.5rem`, `30` to `1rem`, `40` to `2rem` and `section` to `clamp(2rem, 5vw, 5rem)`. Only supplied slugs get utilities. Include `0` for explicit zero spacing.
2. `settings.spacing.spacingScale` generates sizes. For this alternative, remove `spacingSizes` and add the following object at `settings.spacing.spacingScale`. This five-step scale produces slugs `30` to `70` in steps of ten, centered on `50` at `1rem`. Use `+` for additive steps or `*` for multiplication.

```json
{
    "operator": "+",
    "increment": 0.25,
    "steps": 5,
    "mediumStep": 1,
    "unit": "rem"
}
```

3. `settings.custom.framework.spacingScale` accepts a plugin-only map such as `{ "0": "0", "20": "0.5rem", "30": "1rem" }`. This does not register WordPress preset variables. Use literal CSS sizes for custom utilities if the native presets are absent.
4. Without any of these, the plugin uses its bundled spacing scale.

### Viewports and extra breakpoints

| Rule in the example | Active width | Example class |
| --- | --- | --- |
| Default | All widths unless overridden | `fs-display-flex` |
| `settings.viewport.mobile` | Up to and including 520px | `fs-display-mobile-none` |
| `settings.viewport.tablet` | Above 520px through 860px | `fs-display-tablet-inline` |
| `breakpoints.sm` | 640px and up | `fs-padding-top-sm-20` |
| `breakpoints.md` | 900px and up | `fs-padding-top-md-30` |
| `breakpoints.wide` | 1200px and up | `fs-padding-top-wide-40` |

Mobile and Tablet each inherit the default independently. Without viewport settings, WordPress uses 480px and 782px. Keep both keys for the plugin's column presets. A theme that defines only Tablet gets only that stylesheet, even though the preset still writes a Mobile width.

The extra names are theme-defined. In this example `md` means a minimum width of 900px. In the default inspector, choose an extra breakpoint using its label. Use **Width breakpoint** for column widths. A minimum width may overlap a WordPress viewport. At 700px both `sm` and Tablet apply. The plugin loads viewport sheets after the base sheet, so a matching Tablet rule wins at equal specificity. Avoid competing declarations.

The plugin's **Off** mode leaves utility styling to the theme. **Editor only** loads utilities only in the editor. **Editor + front end** also loads the utility bundle when a rendered block uses a recognized utility. This includes the base stylesheet and the available viewport stylesheets with [WordPress media queries](https://make.wordpress.org/core/2026/11/18/api-for-style-state-aware-block-styling-controls/). A block using just one class can trigger the whole bundle.

## Plugin settings

All keys in this section belong under `settings.custom.framework`. Use [nested maps and scalar values](https://developer.wordpress.org/themes/global-settings-and-styles/settings/custom/) for these settings. Keep the spelling and capitalization shown in the example.

| Key | What to supply |
| --- | --- |
| `breakpoints` | Minimum widths in ascending order. Use `xs` at zero for the base. Name extra widths with lowercase letters and digits, starting with a letter. The generator reserves `default`, `mobile` and `tablet`. |
| `containerMaxWidths` | A maximum width per matching breakpoint for **Constrain width** on Columns. The sample uses `38rem`, `52rem` and `72rem`. |
| `containerPaddingX` | A Sass value exported as `$framework-container-padding-x`. It does not apply automatic padding or control Cover bleed. |
| `spacingScale` | Optional [plugin-only spacing map](#choose-a-spacing-source). |
| `blockControls` | A block slug mapped to a space-separated list of utility groups. This extends built-in controls. It does not apply classes to every instance. |
| `utilities` | Custom declarations shared by every block with the `custom` group. |
| `optionSets` | Maps of supported class names to editor labels for four specialized selectors. |

### Block controls

Use short slugs here. For example, `column` targets `core/column`. In native `settings.blocks`, use the full `core/column` name. The example provides these combinations.

| Core block slug | Groups added by the example | Typical use |
| --- | --- | --- |
| `columns` | `display gap alignItems justifyContent` | Align children on a row. |
| `column` | `display padding alignSelf order custom` | Change a single child's padding or placement. |
| `group` | `display alignItems justifyContent gap custom` | Adjust a Row layout or switch a Group to grid. |
| `paragraph` | `display margin custom` | Balance text or adjust spacing above a paragraph. |
| `image` | `display padding alignSelf` | Align the image wrapper within a flex container. |
| `cover` | `display position zindex blendMode` | Adjust positioning and stacking on the Cover wrapper. |

The following plugin blocks already provide `display position zindex`. The example adds the groups below. Enable the relevant plugin blocks in WordPress. Insert FS Index Block inside a Column and FS Showcase Gallery inside FS Content Showcase.

| Plugin block slug | Additional groups |
| --- | --- |
| `accordion-interactive`, `advanced-dropdown`, `carousel`, `content-showcase`, `tabs-interactive` | `margin` |
| `alert`, `index-block` | `padding margin` |
| `content-wrapper` | `padding margin gap alignItems justifyContent custom` |
| `showcase-gallery` | `alignSelf` |

**Other targets.** Dynamic Picture (`fs-blocks/dynamic-picture-block`) uses the two Picture option sets below. Accordion Item, Advanced Dropdown Item, Carousel Slide and Tab Item use their own controls. Leave `modal` out of `blockControls`. A display utility on its outer overlay can make a closed dialog intercept clicks. Style a Content Wrapper inside the modal instead.

Additional slugs outside the plugin's registered set are treated as core block names. Check both the editor and the saved front end before extending another block. A dynamic block such as Latest Posts can show the class in the editor and omit it from its PHP output.

### Utility class reference

Replace `{size}` with a spacing slug and `{value}` with one of the listed choices. For a responsive override, insert the viewport or breakpoint just before the value. For example, `fs-display-inline-flex` becomes `fs-display-tablet-inline-flex`. For spacing, the side comes before the viewport and the sign comes after it.

| Group | Class pattern | Choices and effect |
| --- | --- | --- |
| `display` | `fs-display-{value}` | `none`, `block`, `inline`, `inline-block`, `flex`, `inline-flex`, `grid`, `inline-grid`, `table`, `table-row`, `table-cell`. `none` removes the block from layout. |
| `padding` | `fs-padding-{size}`, `fs-padding-top-{size}` | All sides or one side group below. |
| `margin` | `fs-margin-{size}`, `fs-margin-top-negative-{size}`, `fs-margin-horizontal-auto` | A size, its negative except zero, or `auto`. Same side groups as padding. |
| `gap` | `fs-gap-{size}`, `fs-row-gap-{size}`, `fs-column-gap-{size}` | Both axes, rows or columns of a flex or grid container. |
| `alignItems` | `fs-align-items-tablet-{value}` | `start`, `end`, `center`, `baseline`, `stretch`. Responsive only. |
| `justifyContent` | `fs-justify-content-mobile-{value}` | `start`, `center`, `end`, `between`. Responsive only. `between` means `space-between`. |
| `alignSelf` | `fs-align-self-{value}` | `start`, `center`, `end`, `baseline`, `stretch` on one child. |
| `order` | `fs-order-{value}` | `first` (−1), `0` through `5`, `last` (6). This changes visual order only. Keep reading and keyboard order meaningful. |
| `position` | `fs-position-{value}` | `static`, `relative`, `absolute`, `fixed`, `sticky`. Offsets and translation are listed below. |
| `zindex` | `fs-z-index-{value}` | `negative-1`, `0`, `1`, `2`, `3` within the stacking context. |
| `blendMode` | `fs-mix-blend-{value}` | `normal`, `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color-dodge`, `color-burn`, `hard-light`, `soft-light`, `difference`, `exclusion`, `hue`, `saturation`, `color`, `luminosity`. |
| `custom` | `fs-custom-{slug}` | Every entry in the theme's `utilities` map. |

- **Spacing sides** include `top`, `right`, `bottom`, `left`, `horizontal` (left and right) and `vertical` (top and bottom). Omit the side for all four. Examples include `fs-padding-top-wide-30`, `fs-margin-left-tablet-negative-20` and `fs-margin-mobile-auto`.
- **Position offsets** use `fs-top-`, `fs-bottom-`, `fs-start-` (left) or `fs-end-` (right) followed by `0`, `50` or `100` percent. For example, `fs-top-tablet-50` pairs with `fs-translate-middle-tablet-y`. The `x` and `y` translations shift the element by half its own size along that axis.
- **Alignment** depends on layout. Use the native Row toolbar or Layout panel for the default alignment. A responsive class such as `fs-justify-content-tablet-between` overrides it only within that range. Set `alignItems` and `justifyContent` on the parent, `alignSelf` on the child. If only responsive alignment groups are enabled and there are no extra breakpoints, use Tablet or Mobile to see the fields.
- **Selection** works best with one setting per property and range. For example, `fs-display-flex fs-display-tablet-inline fs-display-mobile-none` switches between three displays. To hide only on mobile, choose just `fs-display-mobile-none`. Utility declarations use `!important`. Remove competing utilities before diagnosing a native style.

### Widths, negative margins and spans

- Individual Column widths use `fs-column-width-1` through `fs-column-width-12`. A width of 6 takes half a row, `fs-column-width-mobile-12` takes the full row on mobile, and zero clears the selected width. The Columns toggle adds `fs-columns-constrained`.
- The first three presets size the existing children for 2, 3 or 4 equal columns per row on desktop and tablet. The fourth sets 4 on desktop and 2 on tablet. All four use one column on mobile. They replace widths on direct children, including extra breakpoints. **Reset columns** clears those widths.
- **Negative margins** edits WordPress spacing on the selected viewport. Paragraph and Index offer individual edges. Content Wrapper also offers all sides, horizontal and vertical. This panel is independent of the `margin` class picker.
- The RichText span format uses the display, margin, padding and position catalogs and the active palette. It is independent of `blockControls`.

**Column limitation.** Preset widths use the global gap for their calculations. A different local gap can leave unused space or wrap columns. A width set only on mobile can also affect wrapping at wider widths. Check the actual row at each breakpoint, especially when combining native percentage widths with plugin overrides.

## Custom utilities

Give each entry in `settings.custom.framework.utilities` a unique label, a CSS property and one CSS value. Use lowercase hyphenated slugs starting with a letter. The plugin adds `fs-custom-` and generates viewport variants. Enable `custom` on each block that needs this picker.

| Example slug | Declaration | How to use it |
| --- | --- | --- |
| `card-inset` | `padding: var(--wp--preset--spacing--30)` | Apply `fs-custom-card-inset` for the theme's standard inset. |
| `section-inset` | `padding-block: var(--wp--preset--spacing--section)` | Apply `fs-custom-wide-section-inset` for fluid vertical spacing from 1200px. |
| `balance-text` | `text-wrap: balance` | Use `fs-custom-balance-text` on a short paragraph. |
| `reserve-space` | `visibility: hidden` | Use `fs-custom-mobile-reserve-space` to hide content on mobile while retaining its space. Keep essential content visible. |
| `center-grid` | `place-items: center` | Pair `fs-display-grid` with `fs-custom-center-grid` on a Group to center its items. |

For a new utility, add a sibling entry to the same map. For example, the following entry creates `fs-custom-reading-width` and `fs-custom-tablet-reading-width`.

```json
{
    "reading-width": {
        "label": "Reading width",
        "property": "max-width",
        "value": "65ch"
    }
}
```

Use a lowercase property name and a nonempty CSS value string. Keep selectors, media queries and multi-property rules in the theme stylesheet. Avoid `mobile` and `tablet` as hyphen-separated words inside custom utility and spacing slugs. The current class audit can mistake them for viewport markers. For example, choose `reserve-space` and pick Mobile in the editor instead of naming a utility `hide-mobile-label`.

## Specialized option sets

Each `settings.custom.framework.optionSets` entry maps exact class names to labels. A supplied list of recognized values replaces that selector's built-in choices. **Omit an option set to keep all its choices.** The sample deliberately shows subsets so you can see how to curate them. Unrecognized class names do not create CSS. Use `utilities` for a new declaration.

### Cover and Alert

| Key | Accepted classes | Effect |
| --- | --- | --- |
| `bleedCoverOptions` | `fs-cover-bleed-left`, `fs-cover-bleed-right` | Extend the Cover background on one side. **None** and **Featured** (`fs-cover-featured`) remain separate choices. Featured is a class hook for the theme. |
| `alertOptions` | `fs-alert-primary`, `fs-alert-secondary`, `fs-alert-success`, `fs-alert-danger`, `fs-alert-warning`, `fs-alert-info`, `fs-alert-light`, `fs-alert-dark` | Select an alert color treatment. **Default** clears the variant. |

Cover bleed currently uses fixed offsets at 1024px, 1200px and 1400px. These rules do not read `containerMaxWidths`. At 1200px, the example theme left a 132px inset in constrained post content during testing. Check edge alignment in your template before relying on bleed.

### Picture borders and radii

Dynamic Picture applies these classes to its image. In the tables, replace `{side}` with `top`, `end` (right), `bottom` or `start` (left). These refer to physical sides. The [option catalog](../../data/utility-classes/classes.js) contains every exact class and default label.

| `borderOptions` pattern | Accepted values | Effect |
| --- | --- | --- |
| `fs-border-{width}` | `0`, `1`, `2`, `3`, `4`, `5` | Remove the border or set a solid border of 1–5px. |
| `fs-border-{side}` | All four sides individually | Apply the default solid border to that side. |
| `fs-border-{side}-{width}` | Same six widths | Remove or size a single side, e.g. `fs-border-bottom-2`. |
| `fs-border-{color}` | `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light`, `dark`, `white` | Set border color. Combine with a width or side to create a visible border. |

| `borderRadiusOptions` pattern | Accepted values | Effect |
| --- | --- | --- |
| `fs-border-radius-{size}` | `0`, `1`, `2`, `3`, `4`, `5` | Set every corner to `0`, `0.2rem`, `0.25rem`, `0.375rem`, `0.5rem` or `1rem`, respectively. |
| `fs-border-radius-{shape}` | `circle`, `pill` | Apply `50%` or `50rem`. Use a square image for a circle. |
| `fs-border-radius-{side}` | All four sides individually | Round both corners of that side to `0.25rem`. |
| `fs-border-radius-{side}-{size}` | Same six sizes | Set both corners of one side, e.g. `fs-border-radius-top-3`. |

## Check a new theme

1. Build against the intended file. Check the class coverage result and deploy the matching ZIP. The audit checks CSS selectors, while layout and interactivity need browser checks.
2. Verify the selected block's `blockControls` entry and its native block supports. Use a Row for flex alignment. Content Wrapper needs a flex or grid display for its gap tools.
3. Save and reopen a page. Inspect both the saved classes and the rendered wrapper. Compare the editor with the front end at 520/521px, 860/861px and 1199/1200px for this example.
4. Clear a mobile override and verify the default survives. If the editor and front end disagree, check the utility CSS mode, the active theme's viewport settings and the [asset loading guide](frontend-assets-and-classes.md).
