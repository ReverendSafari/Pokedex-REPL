import { PokeAPI, type Location } from "./pokeapi";
import { type State } from "./state";

export async function commandMap(state: State): Promise<void> {
    const rl = state.rl;
    try {
        const data = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
        for (const item of data.results) console.log(item.name);
        state.nextLocationsURL = data.next;
        state.prevLocationsURL = data.previous; 
    } catch {
        console.log("failed to fetch locations, please try again");
    }

}