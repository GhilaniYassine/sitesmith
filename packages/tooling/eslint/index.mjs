import js from "@eslint/js";
import tseslint from "typescript-eslint";

/**
 * Shared flat config for all Sitesmith packages.
 * Extend per package: `export default sitesmithConfig(...overrides)`.
 */
export function sitesmithConfig(...extra) {
  return tseslint.config(
    {
      ignores: [
        "**/dist/**",
        "**/.next/**",
        "**/node_modules/**",
        "**/coverage/**",
        "**/.scratch/**",
      ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
      rules: {
        "@typescript-eslint/no-unused-vars": [
          "error",
          { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
        ],
        "@typescript-eslint/consistent-type-imports": "error",
      },
    },
    ...extra,
  );
}

export default sitesmithConfig();
