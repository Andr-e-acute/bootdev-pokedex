import { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
    const caughtPokemon = Object.keys(state.pokedex);

    if (caughtPokemon.length === 0) {
        console.log("Your Pokedex is empty. Go catch some Pokémon!");
        return;
    }
    console.log("Your Pokedex:");

    caughtPokemon.forEach((name) => {
        const pokemon = state.pokedex[name];
        console.log(` - ${pokemon.name}`);
    });
}
