export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    constructor(interval) {
        this.#interval = interval;
        this.startReapLoop();
    }
    add(key, val) {
        const entry = {
            createdAt: Date.now(),
            val,
        };
        this.#cache.set(key, entry);
    }
    get(key) {
        const entry = this.#cache.get(key);
        if (!entry) {
            return undefined;
        }
        return entry.val;
    }
    reap() {
        const now = Date.now();
        // Loop through every single item in the map
        for (const [key, entry] of this.#cache) {
            // If the item is older than our interval...
            if (now - entry.createdAt > this.#interval) {
                // ...delete it!
                this.#cache.delete(key);
            }
        }
    }
    startReapLoop() {
        // setInterval runs the 'reap' function every 'this.interval' milliseconds
        this.#reapIntervalId = setInterval(() => {
            this.reap();
        }, this.#interval);
        // This tells Node.js: "If this timer is the only thing running, you can exit."
        // (Prevents the program from hanging open forever just because of the cache)
        this.#reapIntervalId.unref();
    }
    // 8. Stop the timer (useful for cleanup)
    stopReapLoop() {
        if (this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
}
