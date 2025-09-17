import { State } from "../state";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
    const pokedex = state.pokeDex;
    const name = args[0];
    const pokemon = pokedex[name];

    if (name === undefined) {
        console.log("No name provided");
        return;
    }

    if (pokemon === undefined) {
        console.log("Pokemon not in pokedex");
        return;
    }

    console.log(`Name: ${name}\nHeight: ${pokemon.height}\nWeight: ${pokemon.weight}\nStats:`);
    for (let stat of pokemon.stats) {
        console.log(`   -${stat.name}: ${stat.value}`);
    }
    console.log("Types:");
    for (let type of pokemon.types) {
        console.log(`   -${type}`);
    }

}