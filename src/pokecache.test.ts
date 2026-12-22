import { PokeCache } from "./pokecache.js";
import { test, expect } from "vitest";

test("stores values under separate keys and replaces an existing value", () => {
  const cache = new PokeCache(1000);
  try {
    cache.add("first", { name: "original" });
    cache.add("second", 0);
    cache.add("first", { name: "updated" });

    expect(cache.get<{ name: string }>("first")).toEqual({ name: "updated" });
    expect(cache.get<number>("second")).toBe(0);
    expect(cache.get("missing")).toBeUndefined();
  } finally {
    cache.stopReapLoop();
  }
});

test("fresh entries should stay available and old entries should get removed", async () => {
  const cache = new PokeCache(500);
  try {
    cache.add("first", "i will expire");
    await new Promise((resolve) => setTimeout(resolve, 250));
    cache.add("second", "i will remain");

    await expect
      .poll(() => cache.get("first"), { timeout: 1000 })
      .toBeUndefined();
    expect(cache.get("second")).toBe("i will remain");
  } finally {
    cache.stopReapLoop();
  }
});
