// 1. IMPORT the Cache class
import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    // 2. CREATE the cache instance
    // We specify <ShallowLocations> so the cache knows what kind of data it holds.
    // We pass a time interval (e.g., 5000ms * 60 = 5 minutes) for the reap loop.
    cache = new Cache(5000 * 60);
    constructor() { }
    async fetchLocations(pageURL) {
        const url = pageURL || `${PokeAPI.baseURL}/location-area`;
        // 3. CHECK Cache (Is it in the fridge?)
        const cachedData = this.cache.get(url);
        if (cachedData) {
            // If we found it, return it immediately! No network needed.
            // (Optional: Log it so you can see it working)
            // console.log("Cache Hit!"); 
            return cachedData;
        }
        // 4. FETCH (Go to the store)
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }
        const data = (await response.json());
        // 5. SAVE to Cache (Put leftovers in fridge)
        this.cache.add(url, data);
        return data;
    }
    async fetchLocation(locationName) {
        console.log(`Fetching location: ${locationName}`);
    }
    async getLocationArea(loationName) {
        const url = `${PokeAPI.baseURL}/location-area/${loationName}`;
        const cached = this.cache.get(url);
        if (cached) {
            return cached;
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }
        const data = (await response.json());
        this.cache.add(url, data);
        return data;
    }
    async getPokemon(pokemonName) {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cached = this.cache.get(url);
        if (cached) {
            return cached;
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Pokemon not found:`);
        }
        const data = (await response.json());
        this.cache.add(url, data);
        return data;
    }
}
