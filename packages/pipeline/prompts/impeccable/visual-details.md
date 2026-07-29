<!-- GENERATED — do not edit. Regenerate with `pnpm sync:impeccable` (impeccable@3.4.0). -->

# Impeccable guidance — Visual Details

Detector-enforced anti-patterns. Generated sites must avoid all of these; `impeccable detect` gates every variation before it is shown, deployed, or exported.

- **Border accent on rounded element** (`border-accent-on-rounded`, slop): Thick accent border on a rounded card — the border clashes with the rounded corners. Remove the border or the border-radius.
- **Decorative grid-line background** (`codex-grid-background`, slop): A decorative grid or line-field background drawn with hairline linear-gradient layers tiled by a fixed pixel cell is a recurring generated-UI signature. Reserve grid overlays for actual canvas, map, blueprint, or measurement surfaces; elsewhere use product structure or a plain surface.
- **Radius outside DESIGN.md** (`design-system-radius`, quality): A border-radius value is outside the DESIGN.md rounded scale. Use a documented radius token or update the design system if the new shape is intentional.
- **Hairline border with wide shadow** (`gpt-thin-border-wide-shadow`, slop): A hairline border paired with a wide, diffuse shadow is a recurring generated-UI signature. Commit to one — a defined edge or a soft elevation — rather than both at once.
- **Repeating-gradient stripes** (`repeating-stripes-gradient`, slop): Repeating-gradient stripes used as surface decoration are a recurring generated-UI signature. Reach for a deliberate texture or leave the surface plain.
- **Side-tab accent border** (`side-tab`, slop): Thick colored border on one side of a card — the most recognizable tell of AI-generated UIs. Use a subtler accent or remove it entirely.
