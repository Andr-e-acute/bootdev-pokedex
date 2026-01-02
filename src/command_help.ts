import { State } from "./state";
export function commandHelp(state: State): void {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    for (const commandName in state.commands
    ) {
        const command = state.commands[commandName];
        console.log(`${command.name}: ${command.description}`);
    }
}