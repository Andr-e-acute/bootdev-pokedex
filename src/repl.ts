import { State } from "./state.js"

export function cleanInput(input: string): string[] {
    if (input.length === 0) {
        return [];
    }
    return input.toLowerCase().trim().split(/\s+/);
}
export function startREPL(state: State) {
    // Use the interface from the state
    state.repl.prompt();

    state.repl.on("line", async (line) => {
        const words = cleanInput(line);

        if (words.length === 0) {
            state.repl.prompt();
            return;
        }

        const commandName = words[0];
        const args = words.slice(1);
        const command = state.commands[commandName];

        if (command) {
            try {
                // Pass the ENTIRE state to the command
                await command.callback(state, ...args);
            } catch (err) {
                console.error(err);
            }
        } else {
            console.log("Unknown command");
        }

        state.repl.prompt();
    });

}