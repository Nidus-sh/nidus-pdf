import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getSuiteApps, isCurrentApp } from "./suite.ts";

describe("suite helpers", () => {
  it("marks pdf as the active app", () => {
    assert.equal(isCurrentApp("pdf"), true);
    assert.equal(isCurrentApp("assets"), false);
  });

  it("allows overriding the Nidus Assets URL for local development", () => {
    const apps = getSuiteApps("http://localhost:43123");
    const assets = apps.find((app) => app.id === "assets");
    assert.equal(assets?.url, "http://localhost:43123");
  });
});
