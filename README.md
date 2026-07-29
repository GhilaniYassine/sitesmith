# Sitesmith

A SaaS platform that turns a brand description into a genuinely unique, production-quality website — not a templated theme. Users live-edit the result through a visual editor and an AI chat editor that share one project state, then ship it via managed deploy or clean code export.

## How it works

1. **Brand intake** — structured form + freeform description, optional assets and reference sites.
2. **Generation** — a staged AI pipeline produces 3 deliberately divergent design directions (typography pairing, color system, spacing rhythm, composition), each realized as a full site.
3. **Critique & refinement** — every generated site passes a deterministic [Impeccable](https://github.com/pbakaus/impeccable) anti-pattern gate plus an LLM editorial pass before the user sees it.
4. **Editing** — a visual editor and an AI chat editor both emit the same typed ChangeSets against a shared Site IR; they can never drift apart.
5. **Shipping** — one-click deploy to managed Docker infra, or export the site as a clean, standalone Next.js codebase (zip or GitHub push).

## Architecture at a glance

- **Site IR is the single source of truth.** Editors and AI mutate a typed JSON document through one reducer; a compiler emits a standalone Next.js project only at critique/export/deploy time.
- **Element library** owns structure, behavior, and accessibility; every visible pixel decision (tokens, per-instance styling) is generated fresh per project.
- **Provider-agnostic AI layer**: OpenRouter by default, BYOK for OpenAI/Anthropic, and an external-agent path (Claude Code) behind one interface.

## Monorepo layout

| Path                | Purpose                                                          |
| ------------------- | ---------------------------------------------------------------- |
| `apps/web`          | Next.js platform app: dashboard, intake, editors, API routes     |
| `apps/worker`       | pg-boss job runner: generation, compile, critique, build, deploy |
| `packages/ir`       | Site IR types, zod schemas, ChangeSet reducer, style compiler    |
| `packages/elements` | Headless element library: manifests + structural components      |
| `packages/render`   | Shared IR → React interpreter (preview and compiled output)      |
| `packages/ai`       | Provider abstraction + adapters                                  |
| `packages/pipeline` | Staged generation state machine + prompts                        |
| `packages/critique` | Impeccable detect wrapper + LLM editorial critique               |
| `packages/compiler` | IR → standalone Next.js project emission; export                 |
| `packages/db`       | Drizzle schema, migrations, pg-boss setup                        |
| `packages/tooling`  | Shared tsconfig/eslint/prettier presets                          |

## Development

Requires Node 22 (`.nvmrc`) and pnpm 11 (`corepack enable`).

```sh
pnpm install
docker compose up -d   # local Postgres (see .env.example for config)
pnpm build             # turbo: all packages + apps
pnpm test
pnpm lint
pnpm typecheck
```

Notes:

- Builds run on the native TypeScript 7 toolchain; linting resolves TS 6 internally
  (typescript-eslint does not support TS 7 yet) — both are wired via `packages/tooling`.
- Shared dependency versions live in the pnpm `catalog` (`pnpm-workspace.yaml`).
- `pnpm sync:impeccable` regenerates the committed Impeccable prompt fragments in
  `packages/pipeline/prompts/impeccable/` from the pinned `impeccable` release;
  CI fails if they drift.
