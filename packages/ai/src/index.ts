/**
 * @sitesmith/ai — the provider abstraction. Exposes the AIProvider interface
 * (capabilities, generateObject, streamText, optional runAgent) with graceful
 * structured-output degradation in the base adapter; pipeline code never
 * branches on provider. Adapters land in Phase 5 (OpenRouter default),
 * Phase 9 (BYOK), and Phase 10 (Claude Code agent path).
 */
export const AI_LAYER_VERSION = "0.0.0";
