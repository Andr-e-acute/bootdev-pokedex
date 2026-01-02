import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Please provide a location area name to explore.");
        return;
    }

    const areaName = args[0].toLowerCase();
    try {
        // 2. Fetch data
        console.log(`Exploring ${areaName}...`);
        const data = await state.pokeapi.getLocationArea(areaName);

        // 3. Print Pokemon
        console.log("Found Pokemon:");
        for (const encounter of data.pokemon_encounters) {
            console.log(` - ${encounter.pokemon.name}`);
        }
    } catch (err) {
        console.log("Area not found or something went wrong.");
    }
}