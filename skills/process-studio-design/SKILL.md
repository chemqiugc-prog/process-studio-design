---
name: process-studio-design
description: "Design, implement or review compact professional workspaces in the Process Studio and ProAct visual language. Use for simulation tools, engineering dashboards, editors, property tables, analysis panels, technical AI workspaces, 模拟工作区、物性表格、流程画布、明暗主题和工程软件界面. Use on explicit style requests or when extending such a workbench; not for marketing sites, brand art or numerical solver design."
---

# Process Studio design

Treat the working object as the center of the interface. Preserve the host's identity; these patterns do not require its users to be chemical engineers. Do not insert a ProAct logo or name into an unrelated product.

## Start from the work

1. Read existing components, styles, locale hooks, focus behavior and the state that drives them. Name the user's object, decision and next action in one sentence for yourself. Keep functioning code and semantics.
2. Select a surface below. Identify one primary region, one persistent way to navigate, and one owner for each command. Remove duplicate controls before adding chrome.
3. Map the semantic roles in [assets/tokens.css](assets/tokens.css) to the host theme. Reuse its controls where possible. Use the supplied file directly only in a new scoped surface. Keep theme data on the nearest shared shell, including any portal host.
4. Build all relevant states. Use [references/patterns.md](references/patterns.md) for component-level decisions and inspect [assets/example.html](assets/example.html) for a self-contained example. Preserve action handlers, validation, shortcuts and accessibility.
5. Perform the acceptance pass below. Report what changed, what was tested, and any remaining limitations. Never present a static illustration as live functionality.

## Choose a surface

| Primary task | Start with | Avoid |
| --- | --- | --- |
| Edit a model or diagram | Transparent tools in a single bar, large canvas, selected-object inspector | Permanent help text over the drawing |
| Compare measurements | Flat table with a fixed header, units and a linked plot | One card per value or rainbow status tags |
| Review a proposed change | Old → new values, affected scope, one decision row | Chat prose that buries the approval |
| Work with ProAct | Readable conversation column, contextual artifact preview, persistent composer | Duplicate histories, raw private reasoning or fake progress |
| Configure settings | One list of groups, one control per row | A dashboard of settings cards |

## Style contract

- The large surface stays quiet. Use one neutral navigation plane, a single seam into the working plane, and an accent that means selection or action. Reserve green, amber and red for data state. Never make color the only signal.
- English navigation and short display labels: Oxanium. Reading, forms and tables: Inter. Code and fixed-width identifiers: JetBrains Mono. Provide Chinese system fallbacks; set numeric columns to tabular figures. Use zero letter spacing.
- Start at 13–14 px body, 12 px column labels, 16–18 px section titles. Use compact controls with stable geometry, 6 px corners and 8 px maximum for panels. Do not scale fonts with viewport width.
- One label per concept. Put explanations in tooltips or contextual help, not permanent subtitles. Use the project's icon set for common actions; give icon-only controls accessible names. Label destructive actions explicitly.
- Motion follows the event. Hover changes tint in 140 ms, selection moves in roughly 180 ms. Keep glow local to focus or one active action. Never obscure a label, port, measurement or cursor. Honor reduced motion.
- Show evidence honestly: missing is not zero; a completed calculation may fail a target. Separate a preview from a committed change. Preserve unit, scope and data provenance.

## Acceptance pass

- Exercise a representative action with keyboard and pointer, including cancel, reset or return. Check focus restoration. Inspect empty, pending, partial, error, success and stale states that exist in the product.
- Check light, dark and system-following modes, including native inputs, disabled states, scrollbars, nested menus, dialogs, tooltips and chart labels.
- Inspect 1440, 1024 and 390 px layouts or the host's supported minimum. Test a long name in Chinese and English. Let a table scroll inside its own region; never let it enlarge the page.
- Use real data when available. Mark fixtures explicitly. Confirm plots, selected rows and readouts refer to the same observation. Never change the underlying computation for a visual outcome.
- When changing this skill's tokens, run `node scripts/check.mjs` from this directory. This audits the palette, not a host app's rendered accessibility.
