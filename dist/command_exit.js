export function commandExit(state) {
    console.log("Closing the Pokedex... Goodbye!");
    state.repl.close(); // Stop listening
    process.exit(0); // Kill the program
}
