<!-- GENERATED — do not edit. Regenerate with `pnpm sync:impeccable` (impeccable@3.4.0). -->

# Impeccable guidance — Motion

Detector-enforced anti-patterns. Generated sites must avoid all of these; `impeccable detect` gates every variation before it is shown, deployed, or exported.

- **Decorative blinking cursor** (`blinking-cursor`, slop): A blinking text cursor animated into a hero or landing section simulates typing where no input exists. It borrows the dev-tool aesthetic as decoration. Real editable fields draw their own caret; anywhere else, let the composition hold attention without a fake prompt.
- **Bounce or elastic easing** (`bounce-easing`, slop): Bounce and elastic easing feel dated and tacky. Real objects decelerate smoothly — use exponential easing (ease-out-quart/quint/expo) instead.
- **Image hover transform** (`image-hover-transform`, slop): Scaling or rotating an image on hover is a recurring generated-UI signature. Let imagery sit still, or use a subtler, purposeful interaction.
- **Layout property animation** (`layout-transition`, quality): Animating width, height, padding, or margin causes layout thrash and janky performance. Use transform and opacity instead, or grid-template-rows for height animations.
- **Auto-scrolling marquee** (`marquee`, slop): Continuously auto-scrolling content demands attention it has not earned and hides half its content at any moment. Reserve motion for content that changes; let readers move at their own pace.
- **Pulsing status dot** (`pulsing-dot`, slop): Small pulsing status dots simulate liveness decoratively. Reserve pulse animation for indicators tied to genuinely live, changing data; a static indicator with clear labeling is honest and calmer.
