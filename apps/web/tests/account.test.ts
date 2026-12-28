import assert from "node:assert/strict";
import test from "node:test";
import { authError } from "../src/features/account/auth-error.ts";
import { profileKey } from "../src/features/profile/profile.ts";

test("sign-in errors map to a message, and unknown ones stay generic", () => {
  assert.equal(authError({ status: 429, code: "invalid_credentials" }), "tooMany");
  assert.equal(authError({ status: 400, code: "invalid_credentials" }), "wrong");
  assert.equal(authError({ code: "something_new" }), "failed");
  assert.equal(authError(new TypeError("fetch failed") as { code?: string }), "failed");
});

test("accounts sharing a browser keep separate profiles, and guests have none", () => {
  assert.notEqual(profileKey("a"), profileKey("b"));
  assert.equal(profileKey(null), undefined);
});
