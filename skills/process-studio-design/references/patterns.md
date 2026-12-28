# Engineering workspace patterns

Use these as defaults for a new surface. Host controls, units and domain conventions take precedence. Exact color pairs live in [tokens.css](../assets/tokens.css). Density and behavior below are guidelines, not requirements to rewrite a working UI.

## Navigation and visual hierarchy

A stable frame has a left rail, a work plane and, when needed, an inspector. Use a 192 px rail, 40 px rows and 18 px icons. Give the active location a softly tinted field, text and a short leading indicator. A collapsed rail is about 56 px; preserve accessible names, tooltips and keyboard focus. Never make hover the only way to open a destination.

Keep the project name in one place. On a start screen with two workflows, make both choices operable without playing a demo. In the workspace, put persistent account, appearance and language controls together. Do not repeat them in every module. A global header can disappear when there is no global action.

Use 24 px between independent regions, 12–16 px within a group, 6–8 px between a label and its field. Prefer dividers and alignment to floating cards. Reserve elevation for transient content. Never add a decorative mock browser frame to an actual tool.

## Controls

- Tools: established icon, stable hit area, accessible name, tooltip on focus and hover. Use the app icon library consistently. Enlarge targets on touch devices.
- Mutually exclusive modes: a segmented group with one moving selection track. Initial selection, keyboard focus and disabled state must be distinct. Use a switch only for a binary setting. Use a menu for a long list.
- Search: keep query, clear button, count and keyboard focus visible. Report no matches inline. A selected option does not move when search starts. Portals inherit the shell's tokens and color scheme.
- Numeric fields: show the unit once, at the head of a column or at the end of an input. Use tabular figures and a consistent precision rule. A missing observation is a dash, never a guessed zero.
- Confirmation: show scope, old and proposed values, and the effect of confirmation. Put the consequential verb on the action, e.g. "Apply to draft". Allow cancel without mutating data.

## Evidence and state

| State | Render | Do not |
| --- | --- | --- |
| No input | One next action or an empty drawing area | Fill a table with zeros |
| Running | Real progress when known; otherwise indeterminate feedback and cancellation when supported | Invent a completion percentage |
| Partial | Label included objects and omitted count | Extrapolate whole-system metrics |
| Completed, off target | Show measured value beside the requirement | Call a converged solution a failed solve |
| Invalidated | Identify which input changed, offer refresh | Present stale results as current |
| Unavailable | Identify the missing input or unavailable service | Repeat the same generic instruction |

Status hue supplements a label, icon or pattern. At low zoom show a compact mark; the detail panel must expose its meaning. A green state in one scope must not be inherited by another.

## Tables and plots

One header per column, values right aligned, row labels left aligned. Put the unit in the header. Start at 9 × 12 px cell padding and 12 px headers. Prefer row separators to vertical grid lines. Keep selected rows discoverable after sorting. Store the selected observation's ID, not its display index. Use an accessible button or radio in interactive rows.

For linked traces, share a domain value (time, ratio, trial ID), never an index into a differently sorted array. Display the active readout beside each legend. Separate panels for different scales unless both axes are explicitly labeled. Show a threshold as a dashed line with its numeric value. Missing points break a line. Provide a table or equivalent text, and a keyboard path to the same evidence.

## Diagrams, code, conversation

Use orthogonal connectors, visible direction and an intentional scale hierarchy. A tower should read larger than a pump. Expose ports that actually exist, not hypothetical connections. Make targets bigger than their visible dots. Recheck labels, lineheads, small symbols and selected states against both canvases. Do not place glow or dot effects above a diagram's labels.

Keep the initial prompt close to the title. Move the composer to the bottom after the first turn and leave it available through reviews. Keep the turn rail beside the conversation column. Focus stops animated placeholders. Display only auditable activity, user-visible summaries, tool results and decisions. Put a code, diagram or results inspector beside the conversation on wide layouts; collapse it into a drawer on narrow ones. A diff uses +/− marks as well as color. Preserve current file and scroll position.

## Motion and adaptation

Animate one selection track instead of every option. Use opacity and small transforms, not layout thrash. At rest the working surface stays still. Reserve continuous motion for real activity; stop it on completion or reset as appropriate. Avoid pointer decoration over text, controls and result grids. Under reduced motion, preserve the final state with no travel.

Prefer container queries for resizable panels. Collapse secondary navigation before compressing data. On a phone, keep a scrollable data region with stable units and use an ordinary document scroll elsewhere. Include the dialog's portal and closed and open menu states in screenshot comparisons.
