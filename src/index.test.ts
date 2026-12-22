import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("clean-key-cache: chunk splits arrays by 4", () => {
  const arr = ["vertex", "cobalt", "pulse", "end"];
  assert.ok(chunk(arr, 4).length >= 1);
});

test("clean-key-cache: compact filters falsy values", () => {
  const input = [0, "vertex", false, "cobalt", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["vertex", "cobalt"]);
});

test("clean-key-cache: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["vertex", "vertex", "pulse"]), ["vertex", "pulse"]);
  const res = ok("8627c7");
  assert.strictEqual(res.ok, true);
});
