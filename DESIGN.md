# Design

**Idea:** a developer who works through the full stack, shown as four stacked sheets. Color always means a layer; it is never decoration.

| Layer | Color | Text |
|---|---|---|
| Interface | `#ffc531` yellow | ink |
| Application | `#3446d8` cobalt | white |
| Data | `#86dfc6` mint | ink |
| Hardware | `#14162b` ink | white |

- **Ground:** `#f3f5fc`; surface white; muted text `#4d5273`.
- **Dark mode:** light is the default; the choice is saved. Ground `#0f1122`, surface `#171a30`, text `#f1f3fc`. Yellow, cobalt and mint stay the same; hardware lightens to `#474e85` so it stays visible.
- **Motion:** the sheets slide apart on load, then the 3D stack (`src/stack3d.js`) opens only when clicked or tapped (its button, the model, or a project). Never tie it to scroll or pin the page: owner found that confusing, and it blocked scrolling on a phone. Nothing else moves on its own. Reduced motion skips the animation; no WebGL shows the flat sheets.
- **Avoid:** gradients, glass, glows, equal card grids, small labels above headings, fake statistics.

## Rules to build with

Colors, corners and page spacing are tokens at the top of `src/style.css`. Use a token before adding a new value.

**Type.** Funnel Display for headings and labels on sheets; Funnel Sans for everything else.

| Use | Size | Weight |
|---|---|---|
| Name (h1) | 3 to 6rem, scales with the screen | 800 |
| Section heading (h2) | 2.5 to 4.5rem (the stack heading is smaller on phones) | 700 |
| Project heading (h3) | 1.9 to 2.75rem | 700 |
| Lead line | 1.35 to 1.8rem | 500 |
| Project summary | 1.2rem | 400 |
| Body | 1.0625rem, line height 1.6 | 400 |
| Notes and small labels | .9 to .95rem, never smaller | 400 to 600 |

**Spacing.** `--gutter` is the side margin and `--section` the space above and below a section. Keep related items close and put more space above a heading than below it. Body text stays under 65 characters wide.

**Corners.** `--radius` for sheets, panels and phone frames; `--radius-control` for buttons, inputs and messages; a full pill for navigation only. Layer tabs (.6rem) and the desktop screenshot (.75rem) are fixed exceptions, and the three-phone row scales its corners with the screen.

**Buttons and links.**
- One solid cobalt button per view for the main action. It darkens to `--cobalt-deep` on hover.
- Every other action is a text link: weight 600 with a 2px underline.
- Outlined buttons are only for the project picker, where the chosen one fills in.
- Buttons are at least 44px tall. Aim for the same on phone links that stand alone.
- Keyboard focus is always a visible 3px outline.

**Forms.** White fields with a 2px ink border in both themes. Errors sit under the field, use `--error-text`, and say how to fix the problem.

**Project visuals.** Real screens sit on yellow (the interface layer). With no real screen, use a three-step diagram in layer colors. Never use a mockup that did not come from the project.

**Layout.** Two columns, dropping to one at 860px. Alternate the side of the visual only where the project uses phone screens or a diagram.
