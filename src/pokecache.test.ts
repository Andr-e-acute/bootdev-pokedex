import { describe, test, expect } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
    test("add and get", () => {
        const cache = new Cache<string>(5000);
        cache.add("key1", "val1");
        const val = cache.get("key1");
        expect(val).toBe("val1");
    });

    test("reap", async () => {
        // 1. Create a cache with a very short life (50ms)
        const cache = new Cache<string>(50);

        // 2. Add data
        cache.add("key1", "val1");

        // 3. Verify it's there
        expect(cache.get("key1")).toBe("val1");

        // 4. Wait for > 50ms (plus a buffer for the interval to tick)
        await new Promise((resolve) => setTimeout(resolve, 100));

        // 5. Verify it's gone!
        expect(cache.get("key1")).toBeUndefined();

        // Cleanup the interval so the test finishes cleanly
        cache.stopReapLoop();
    });
});