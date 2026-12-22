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
- **Type:** Funnel Display for headings, Funnel Sans for text.
- **Motion:** the sheets slide apart on load, then the 3D stack (`src/stack3d.js`) opens only when clicked or tapped (its button, the model, or a project). Never tie it to scroll or pin the page: owner found that confusing, and it blocked scrolling on a phone. Nothing else moves on its own. Reduced motion skips the animation; no WebGL shows the flat sheets.
- **Avoid:** gradients, glass, glows, equal card grids, small labels above headings, fake statistics.
