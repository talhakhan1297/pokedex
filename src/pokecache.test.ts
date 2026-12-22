import { describe, expect, test } from "vitest";
import { PokeCache } from "./pokecache.js";

describe("testing PokeCache class", () => {
  test("should return a value that was added", () => {
    const cache = new PokeCache();

    cache.add("test-key", "test-value");
    const value = cache.get("test-key");
    expect(value).toBe("test-value");
  });

  test("should return undefined if key is missing", () => {
    const cache = new PokeCache();
    const value = cache.get("test-key");
    expect(value).toBeUndefined();
  });

  test("should replace the value if key is same", () => {
    const cache = new PokeCache();
    cache.add("test-key", "test-value1");
    cache.add("test-key", "test-value2");
    const value = cache.get("test-key");
    expect(value).toBe("test-value2");
  });

  test("should not replace the value if key is different", () => {
    const cache = new PokeCache();
    cache.add("test-key1", "test-value1");
    cache.add("test-key2", "test-value2");
    const value1 = cache.get("test-key1");
    const value2 = cache.get("test-key2");
    expect(value1).toBe("test-value1");
    expect(value2).toBe("test-value2");
  });
});
