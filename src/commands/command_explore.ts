import { State } from "./state"

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    const name = args[0];
    const api = state.pokeAPI;
    
    if (name === undefined) {
        console.log("No location provided");
        return;
    }


    try {
        const data = await api.fetchLocation(name);
        console.log(`Exploring ${data.name}...`);
        console.log(`Found pokemon:`);
        for (let encounter of data.pokemon_encounters) {
            console.log(`- ${encounter.pokemon.name}`)
        }
    } catch (err) {
        console.log(`Error fetching pokemon from location  ${name}`);
    }

}