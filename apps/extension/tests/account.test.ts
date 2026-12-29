import assert from "node:assert/strict";
import test from "node:test";
import { siteOrigin, addRecord, linkAccount, recordsKey, restoreRecords } from "../src/account.ts";
import { makeRecord } from "../src/record.ts";

const record = makeRecord({ rawModel: "gpt-4o", tokens: 1000, hiddenReasoning: false, partial: false }, "IDN", 0);

test("nothing is recorded while signed out", () => {
  assert.equal(addRecord({}, record, "m1"), null);
  assert.equal(addRecord({ account: null }, record, "m1"), null);
});

test("each account keeps its own records", () => {
  const stored = { account: "b", [recordsKey("a")]: [record] };
  assert.deepEqual(addRecord(stored, record, "m1"), { [recordsKey("b")]: [record], lastId: "m1", failed: false });
});

test("the same reply is not recorded twice", () => {
  assert.equal(addRecord({ account: "a", lastId: "m1" }, record, "m1"), null);
});

test("signing out keeps records but unlinks the account", () => {
  assert.deepEqual(linkAccount({ account: "a", [recordsKey("a")]: [record] }, null), { account: null, failed: false });
});

test("records from before accounts go to the first account that signs in", () => {
  assert.deepEqual(linkAccount({ records: [record] }, "a"), { account: "a", failed: false, [recordsKey("a")]: [record], records: [] });
  assert.deepEqual(linkAccount({ records: [] }, "b"), { account: "b", failed: false });
});

test("an unchanged or malformed account changes nothing", () => {
  assert.equal(linkAccount({ account: "a" }, "a"), null);
  assert.equal(linkAccount({ account: "a" }, 5), null);
  assert.equal(linkAccount({ account: "a" }, ""), null);
});

test("the popup connects to the production site", () => {
  assert.equal(siteOrigin, "https://tracko2-web.vercel.app");
});

test("a fresh install gets the account's history back, but no other account's", () => {
  assert.equal(restoreRecords({ account: "a" }, "b", [record]), null);
  assert.deepEqual(restoreRecords({ account: "a" }, "a", [record])?.[recordsKey("a")].map((item) => item.time), [record.time]);
  assert.equal(restoreRecords({ account: "a", [recordsKey("a")]: [record] }, "a", [record]), null);
});
