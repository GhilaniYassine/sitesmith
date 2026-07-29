<!-- GENERATED — do not edit. Regenerate with `pnpm sync:impeccable` (impeccable@3.4.0). -->

# Impeccable guidance — Color & Contrast

Detector-enforced anti-patterns. Generated sites must avoid all of these; `impeccable detect` gates every variation before it is shown, deployed, or exported.

- **AI color palette** (`ai-color-palette`, slop): Purple/violet gradients and cyan-on-dark are the most recognizable tells of AI-generated UIs. Choose a distinctive, intentional palette.
- **Cream / beige palette** (`cream-palette`, slop): A warm cream or beige page background has become the default "tasteful" AI surface, reached for by reflex. Choose a background that comes from a deliberate palette, not the safe warm off-white.
- **Glowing shadow accents** (`dark-glow`, slop): Colored glow shadows — a zero-offset chromatic halo (box- or text-shadow) on any background, or any colored blurred shadow on a dark background — are the default "cool" look of AI-generated UIs. Use neutral elevation shadows and subtle, purposeful lighting instead.
- **Color outside DESIGN.md** (`design-system-color`, quality): A literal color is outside the DESIGN.md palette and sidecar tonal ramps. This may be legitimate, but it should be an intentional design-system addition rather than drift.
- **Gradient text** (`gradient-text`, slop): Gradient text is decorative rather than meaningful — a common AI tell, especially on headings and metrics. Use solid colors for text.
- **Gray text on colored background** (`gray-on-color`, quality): Gray text looks washed out on colored backgrounds. Use a darker shade of the background color instead, or white/near-white for contrast.
- **Radial-gradient background halo** (`radial-halo`, slop): A chromatic radial-gradient wash — saturated at the center, fading to transparent — used as a decorative background glow on a dark page. Same tell as glowing shadows, drawn with a gradient instead of a shadow. Ground the surface with a solid or subtly shifted background instead.
- **Decorative radial spotlight glow** (`radial-spotlight-glow`, slop): A soft, low-opacity accent-colored radial gradient fading to transparent, dropped behind a hero or section as a "spotlight." It is a reflex AI decoration — the translucent cousin of the saturated radial halo. Let the surface stand on its own, or light the composition with a deliberate material accent rather than a floating colored haze.
