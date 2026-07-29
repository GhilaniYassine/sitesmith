import { describe, expect, it } from "vitest";

import { IR_SCHEMA_VERSION } from "./index.js";

describe("@sitesmith/ir", () => {
  it("exposes the IR schema version", () => {
    expect(IR_SCHEMA_VERSION).toBe(1);
  });
});
