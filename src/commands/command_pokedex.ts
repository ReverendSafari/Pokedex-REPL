import { State } from "../state";

export async function commandPokedex(state: State): Promise<void> {
    const pokedex = state.pokeDex;
    const names = Object.keys(pokedex);

    if (names.length < 1) {
        console.log("Pokedex is empty");
        return;
    }

    console.log("Your Pokedex:");
    for (let name of names) {
        console.log(`   -${name}`);
    }
}