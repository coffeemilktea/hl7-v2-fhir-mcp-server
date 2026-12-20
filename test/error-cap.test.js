import test from "node:test";
import assert from "node:assert/strict";
import { fail, ok, maxOutputChars } from "../src/result.js";

test("error text respects the output cap including its marker", () => {
  const cap = maxOutputChars();
  const exact = "a".repeat(cap);
  assert.equal(fail(exact).content[0].text, exact);
  const over = fail(exact + "b");
  assert.equal(over.isError, true);
  assert.equal(over.content[0].text.length, cap);
  const prefix = "a".repeat(cap - "… [truncated]".length - 1);
  assert.equal(fail(prefix + "😀" + "b".repeat(20)).content[0].text, prefix + "… [truncated]");
  assert.deepEqual(ok({ x: 1 }).structuredContent, { x: 1 });
});
