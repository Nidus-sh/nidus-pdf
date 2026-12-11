"use strict";

const assert = require("node:assert/strict");
const { describe, it } = require("node:test");
const { isAllowedAppUrl } = require("../src/urls");

describe("desktop URL rules", () => {
  it("allows Nidus suite HTTPS origins and localhost", () => {
    assert.equal(isAllowedAppUrl("https://pdf.nidus.sh/doc/123"), true);
    assert.equal(isAllowedAppUrl("https://acme.nidus.sh/"), true);
    assert.equal(isAllowedAppUrl("http://localhost:43124/"), true);
  });

  it("blocks external origins", () => {
    assert.equal(isAllowedAppUrl("https://example.com"), false);
    assert.equal(isAllowedAppUrl("http://pdf.nidus.sh"), false);
  });
});
