"use strict";

function isAllowedAppUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:") {
      return (
        parsed.hostname === "pdf.nidus.sh" ||
        parsed.hostname === "nidus.sh" ||
        parsed.hostname.endsWith(".nidus.sh")
      );
    }
    if (parsed.protocol === "http:") {
      return (
        parsed.hostname === "localhost" ||
        parsed.hostname === "127.0.0.1" ||
        parsed.hostname.endsWith(".localhost")
      );
    }
    return false;
  } catch {
    return false;
  }
}

module.exports = { isAllowedAppUrl };
