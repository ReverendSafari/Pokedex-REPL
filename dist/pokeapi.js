//Use cache in fetchLocation
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    #cache;
    constructor(cache) { this.#cache = cache; }
    ;
    async fetchLocations(pageURL) {
        const fullURL = pageURL ? `${pageURL}` : `${PokeAPI.baseURL}/location-area`;
        const cached = this.#cache.get(fullURL);
        if (cached !== undefined) {
            return cached;
        }
        try {
            const res = await fetch(fullURL);
            const data = await res.json();
            this.#cache.add(fullURL, data);
            return data;
        }
        catch (err) {
            if (err instanceof Error) {
                console.log(`Error fetching locations: ${err.message}`);
            }
            throw err;
        }
    }
    async fetchLocation(locationName) {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}/`;
        const cached = this.#cache.get(url);
        if (cached !== undefined) {
            return cached;
        }
        const res = await fetch(url);
        if (!res.ok)
            throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const locationPokemon = {
            name: data.name,
            pokemon_encounters: data.pokemon_encounters,
        };
        this.#cache.add(url, locationPokemon);
        return locationPokemon;
    }
}
