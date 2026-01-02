import { State } from "./state.js"; // Import the type

export function commandExit(state: State): void {
    console.log("Closing the Pokedex... Goodbye!");
    state.repl.close(); // Stop listening
    process.exit(0);    // Kill the program
}