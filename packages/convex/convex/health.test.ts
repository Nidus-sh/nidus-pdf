import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";
import { api } from "./_generated/api";
import schema from "./schema";

const modules = import.meta.glob("./**/*.ts");

describe("health.ping", () => {
  it("reports Nidus Folio as healthy", async () => {
    const t = convexTest(schema, modules);
    const result = await t.query(api.health.ping, {});
    expect(result).toEqual({
      ok: true,
      app: "pdf",
      name: "Nidus Folio",
    });
  });
});
