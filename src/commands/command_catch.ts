import { State, Pokemon } from "../state"


export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    const pokemon_name = args[0]?.toLowerCase();
    const pokeDex = state.pokeDex;

    if (pokemon_name === undefined) {
        console.log("No pokemon name provided");
    }

    let pokemon: Pokemon | null = null;
    console.log(`Throwing a Pokeball at ${pokemon_name}...`);
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon_name}`);
        if (!res.ok) throw new Error("bad status");
        const data = (await res.json()) as PokemonData;
        pokemon = parsePokemonData(data);
    } catch (err) {
        console.log(`Issue fetching pokemon ${pokemon_name}`);
    }

    if (!pokemon) return;

    const catch_chance = 0.5 + (pokemon.base_experience * 0.001);
    const dice_roll = Math.random();

    if (dice_roll > catch_chance) {
        console.log(`${pokemon_name} escaped!`);
    } else if (dice_roll < catch_chance) {
        console.log(`${pokemon_name} was caught!`);
        pokeDex[pokemon_name] = pokemon;
    }

}

type PokemonData = {
    id: number,
    base_experience: number,
    height: number,
    weight: number,
    types: Array<{type: {name: string};}>;
    stats: Array<{base_stat: number; stat: {name: string};}>;
}

function parsePokemonData(data: PokemonData): Pokemon {
    return {
        id: data.id,
        base_experience: data.base_experience,
        height: data.height,
        weight: data.weight,
        types: data.types.map(t => t.type.name),
        stats: data.stats.map(s => ({
            name: s.stat.name,
            value: s.base_stat
        }))
    }
}
