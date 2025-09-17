import { Cache } from "./pokecache";

//Use cache in fetchLocation

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    #cache: Cache;

    constructor(cache: Cache) {this.#cache = cache};

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const fullURL = pageURL ? `${pageURL}` : `${PokeAPI.baseURL}/location-area` ;
        const cached = this.#cache.get(fullURL);
        
        if (cached !== undefined) {
            return cached;
        }


        try {
            const res = await fetch(fullURL);
            const data = await res.json() as ShallowLocations;
            this.#cache.add(fullURL, data);
            return data;
        } catch (err) {
            if (err instanceof Error) {
                console.log(`Error fetching locations: ${err.message}`);
            }
            throw err;
        }
    }

    async fetchLocation(locationName: string): Promise<LocationPokemon> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}/`;
        const cached = this.#cache.get(url);

        if (cached !== undefined) {
            return cached;
        }

        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json() as LocationPokemon;
        const locationPokemon = {
            name: data.name,
            pokemon_encounters: data.pokemon_encounters,

        }
        this.#cache.add(url, locationPokemon);
        return locationPokemon;
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string | null;
    results: Array<{ name: string; url: string }>;
};

export type Location = {
    name: string;
    url: string
};

export type LocationPokemon = {
    name: string;
    pokemon_encounters: Array<{
        pokemon: {name : string};
    }>;
}

