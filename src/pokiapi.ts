// 1. IMPORT the Cache class
import { Cache } from "./pokecache.js";

export interface Location {
    name: string;
    url: string;
}

export interface ShallowLocations {
    count: number;
    next: string | null;
    previous: string | null;
    results: Location[];
}
export interface PokemonEncounter {
    pokemon: {
        name: string;
        url: string;
    };
}
export interface LocationArea {
    name: string;
    pokemon_encounters: PokemonEncounter[];
}
export interface Pokemon {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        base_stat: number;
        stat: {
            name: string;
        };
    }[];
    types: {
        type: {
            name: string;
        };
    }[];
}

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    // 2. CREATE the cache instance
    // We specify <ShallowLocations> so the cache knows what kind of data it holds.
    // We pass a time interval (e.g., 5000ms * 60 = 5 minutes) for the reap loop.
    private cache = new Cache<ShallowLocations>(5000 * 60);

    constructor() { }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL || `${PokeAPI.baseURL}/location-area`;

        // 3. CHECK Cache (Is it in the fridge?)
        const cachedData = this.cache.get(url) as ShallowLocations | null;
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
        const data = (await response.json()) as ShallowLocations;

        // 5. SAVE to Cache (Put leftovers in fridge)
        this.cache.add(url, data);

        return data;
    }
    async fetchLocation(locationName: string): Promise<void> {
        console.log(`Fetching location: ${locationName}`);
    }
    async getLocationArea(loationName: string): Promise<LocationArea> {
        const url = `${PokeAPI.baseURL}/location-area/${loationName}`;
        const cached = this.cache.get(url) as LocationArea | undefined;
        if (cached) {
            return cached;
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }
        const data = (await response.json()) as LocationArea;
        this.cache.add(url, data);
        return data;
    }
    async getPokemon(pokemonName: string): Promise<Pokemon> {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cached = this.cache.get(url) as Pokemon | undefined;
        if (cached) {
            return cached;
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Pokemon not found:`);
        }
        const data = (await response.json()) as Pokemon;
        this.cache.add(url, data);
        return data;
    }

}

