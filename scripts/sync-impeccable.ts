/**
 * Extracts the pinned Impeccable release's anti-pattern registry into
 * committed prompt fragments (packages/pipeline/prompts/impeccable/) that the
 * generation pipeline embeds in Stages 2-4 and 7. CI re-runs this script and
 * fails on any diff, so prompt guidance can never desynchronize from the
 * detector rules that gate generated sites.
 *
 * Run with: pnpm sync:impeccable
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

interface Antipattern {
  id: string;
  category: string;
  name: string;
  description: string;
  skillSection?: string;
  scopes?: string[];
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const impeccableDir = path.join(root, "node_modules", "impeccable");
const outDir = path.join(root, "packages", "pipeline", "prompts", "impeccable");

const { version } = JSON.parse(
  await readFile(path.join(impeccableDir, "package.json"), "utf8"),
) as { version: string };

const registryPath = path.join(impeccableDir, "cli", "engine", "registry", "antipatterns.mjs");
const { ANTIPATTERNS } = (await import(pathToFileURL(registryPath).href)) as {
  ANTIPATTERNS: Antipattern[];
};

const sectionOf = (rule: Antipattern): string =>
  rule.skillSection ?? (rule.category === "slop" ? "General slop tells" : "General quality");

const slug = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const sections = new Map<string, Antipattern[]>();
for (const rule of ANTIPATTERNS) {
  const key = sectionOf(rule);
  const bucket = sections.get(key) ?? [];
  bucket.push(rule);
  sections.set(key, bucket);
}

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const banner = `<!-- GENERATED — do not edit. Regenerate with \`pnpm sync:impeccable\` (impeccable@${version}). -->`;

const files: string[] = [];
for (const [title, rules] of [...sections.entries()].sort(([a], [b]) => a.localeCompare(b))) {
  const body = rules
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((r) => `- **${r.name}** (\`${r.id}\`, ${r.category}): ${r.description}`)
    .join("\n");
  const file = `${slug(title)}.md`;
  files.push(file);
  await writeFile(
    path.join(outDir, file),
    `${banner}\n\n# Impeccable guidance — ${title}\n\n` +
      `Detector-enforced anti-patterns. Generated sites must avoid all of these; ` +
      `\`impeccable detect\` gates every variation before it is shown, deployed, or exported.\n\n` +
      `${body}\n`,
  );
}

await writeFile(
  path.join(outDir, "manifest.json"),
  JSON.stringify({ impeccableVersion: version, ruleCount: ANTIPATTERNS.length, files }, null, 2) +
    "\n",
);

console.log(
  `synced ${ANTIPATTERNS.length} rules from impeccable@${version} into ${sections.size} prompt fragments`,
);
