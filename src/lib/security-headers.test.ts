import assert from "node:assert/strict";
import test from "node:test";
import { applySecurityHeaders, SECURITY_HEADERS } from "./security-headers.ts";

test("security headers cover CSP, referrer, nosniff, permissions and HSTS", () => {
  const headers = new Headers();
  applySecurityHeaders(headers);
  assert.match(headers.get("content-security-policy") ?? "", /default-src 'self'/);
  assert.match(headers.get("content-security-policy") ?? "", /https:\/\/grok\.com/);
  assert.equal(headers.get("referrer-policy"), "no-referrer");
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.match(headers.get("permissions-policy") ?? "", /geolocation=\(\)/);
  assert.match(headers.get("strict-transport-security") ?? "", /max-age=/);
  assert.equal(Object.keys(SECURITY_HEADERS).length >= 5, true);
});
