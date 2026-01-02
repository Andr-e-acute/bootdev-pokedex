import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandExplore } from "./command_explore.js";
import { PokeAPI } from "./pokiapi.js";
import { commandMap, commandMapB } from "./command_map.js";
import { Pokemon } from "./pokiapi.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";



export type State = {
    repl: Interface;
    commands: Record<string, CLICommand>;
    pokeapi: PokeAPI;                // The tool to fetch data
    nextLocationsURL: string | null; // The "next page" bookmark
    prevLocationsURL: string | null; // The "previous page" bookmark
    pokedex: Record<string, Pokemon>;   // The local pokedex
};
export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void> | void;
}
export function initState(): State {
    const commands: Record<string, CLICommand> = {
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        map: {
            name: "map",
            description: "Displays the next 20 locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the previous 20 locations",
            callback: commandMapB,
        },
        explore: {
            name: "explore <area_name>",
            description: "Explores a location area for pokemon encounters",
            callback: commandExplore,
        },
        catch: {
            name: "catch <pokemon_name>",
            description: "Attempts to catch a specified Pokémon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect <pokemon_name>",
            description: "Displays detailed information about a caught Pokémon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Displays all caught Pokémon in your pokedex",
            callback: commandPokedex,
        }
    };

    // Create the readline interface
    const repl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });

    // Return the bundled State
    const state: State = {
        repl,
        commands,
        pokeapi: new PokeAPI(),
        nextLocationsURL: null, // Starts null; the API class handles the default
        prevLocationsURL: null,
        pokedex: {},           // Starts empty
    };
    state.commands = commands;
    return state;
}