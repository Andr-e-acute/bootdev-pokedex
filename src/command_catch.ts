import { State } from "./state.js";
export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Please provide a Pokémon name to catch.");
        return;
    }
    try {
        const name = args[0].toLowerCase();
        const pokemon = await state.pokeapi.getPokemon(name);
        console.log(`Throwing a Pokeball at ${name}...`);
        const difficulty = pokemon.base_experience;
        const roll = Math.random() * difficulty;
        const threshold = 40; // Adjust this value to tweak difficulty
        if (roll > threshold) {
            console.log(`${name} escaped!`);
        } else {
            state.pokedex[name] = pokemon;
            console.log(`Gotcha! ${name} was caught!`);

        }

    } catch (error) {
        console.log("Error fetching Pokémon:", error);
    }
}