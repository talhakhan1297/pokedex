import { PokeCache } from "./pokecache.js";
import { test, expect } from "vitest";

test("stores values under separate keys and replaces an existing value", () => {
  const cache = new PokeCache();
  cache.add("first", { name: "original" });
  cache.add("second", 0);
  cache.add("first", { name: "updated" });

  expect(cache.get<{ name: string }>("first")).toEqual({ name: "updated" });
  expect(cache.get<number>("second")).toBe(0);
  expect(cache.get("missing")).toBeUndefined();
});
