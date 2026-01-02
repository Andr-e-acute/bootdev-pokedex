export function commandHelp(registry) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    for (const commandName in registry) {
        const command = registry[commandName];
        console.log(`${command.name}: ${command.description}`);
    }
}
