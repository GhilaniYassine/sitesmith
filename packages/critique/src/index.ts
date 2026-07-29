/**
 * @sitesmith/critique — spawns `npx impeccable detect --json` on the compiled
 * scratch artifact, normalizes findings, and maps them back to IR nodes via
 * the compiler's nodeId → file:line sourcemap sidecar. Also hosts the
 * single-pass LLM editorial critique. Runs at generation (Stages 6–7),
 * pre-deploy/pre-export, and in CI against golden fixtures.
 * Implementation lands in Phase 6.
 */
export const CRITIQUE_VERSION = "0.0.0";
