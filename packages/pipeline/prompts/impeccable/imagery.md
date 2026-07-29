<!-- GENERATED — do not edit. Regenerate with `pnpm sync:impeccable` (impeccable@3.4.0). -->

# Impeccable guidance — Imagery

Detector-enforced anti-patterns. Generated sites must avoid all of these; `impeccable detect` gates every variation before it is shown, deployed, or exported.

- **Broken or placeholder image** (`broken-image`, quality): <img> tags with empty src, missing src, or placeholder values ship as broken-image boxes. Use real images, generated assets, or remove the tag.
- **Shape-assembled illustration** (`shape-assembled-illustration`, slop): A large inline SVG that builds a pictorial scene from a pile of primitive shapes reads as placeholder clip art, not illustration. Icons, logos, and data graphics are fine at their scale; a hero-sized visual deserves real artwork, a photograph, or a deliberately drawn graphic.
