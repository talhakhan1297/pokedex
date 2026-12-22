export class PokeCache {
  #cache: Map<string, CacheEntry<unknown>>;
  #interval: number;
  #reapIntervalId: NodeJS.Timeout | undefined;

  constructor(interval: number) {
    this.#cache = new Map<string, CacheEntry<unknown>>();
    this.#interval = interval;
    this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
  }

  add<T>(key: string, value: T) {
    this.#cache.set(key, { createdAt: Date.now(), value: value });
  }

  get<T>(key: string): T | undefined {
    return this.#cache.get(key)?.value as T | undefined;
  }

  #reap() {
    for (const [key, cacheEntry] of this.#cache) {
      const isExpired = Date.now() - cacheEntry.createdAt > this.#interval;

      if (isExpired) this.#cache.delete(key);
    }
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}

type CacheEntry<T> = {
  createdAt: number;
  value: T;
};
