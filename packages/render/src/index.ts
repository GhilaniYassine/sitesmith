/**
 * @sitesmith/render — the recursive IR → React interpreter (`renderNode`).
 * The same code path renders the sandboxed live preview and the compiled
 * export, which is what guarantees preview/export fidelity. Render context
 * takes injectable Img/Link primitives (preview shims vs next/image, next/link).
 * Implementation lands in Phase 2.
 */
export const RENDER_RUNTIME_VERSION = "0.0.0";
