import { type State } from "./state";

export async function commandMapb(state: State): Promise<void> {
    const rl = state.rl;

    if (state.prevLocationsURL === undefined || state.prevLocationsURL === null) {
        console.log("No previous locations available");
        rl.prompt();
        return;
    }
    
    try {
        const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
        for (const item of data.results) console.log(item.name);
        state.nextLocationsURL = data.next;
        state.prevLocationsURL = data.previous; 
    } catch {
        console.log("failed to fetch locations, please try again");
    }


}