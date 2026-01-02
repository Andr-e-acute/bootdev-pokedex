import { State } from "./state.js";
export async function commandMap(state: State): Promise<void> {
    const url = state.nextLocationsURL || undefined;
    try {
        const data = await state.pokeapi.fetchLocations(url);
        state.nextLocationsURL = data.next;
        state.prevLocationsURL = data.previous;
        for (const location of data.results) {
            console.log(`${location.name}`);
        }
    }
    catch (err) {
        console.error("Error fetching locations:", err);
    }
}
export async function commandMapB(state: State): Promise<void> {
    // 1. Check if we can actually go back
    if (!state.prevLocationsURL) {
        console.log("you're on the first page");
        return;
    }

    try {
        // 2. Fetch the previous page
        const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);

        // 3. Update bookmarks
        state.nextLocationsURL = data.next;
        state.prevLocationsURL = data.previous;

        // 4. Print the list
        for (const location of data.results) {
            console.log(location.name);
        }
    } catch (err) {
        console.error("Error fetching locations:", err);
    }
}