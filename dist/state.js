import { createInterface } from 'node:readline';
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI } from './pokeapi.js';
import { commandMap } from './command_map.js';
import { commandMapb } from './command_mapb.js';
import { Cache } from './pokecache.js';
import { commandExplore } from './command_explore.js';
import { commandCatch } from './command_catch.js';
import { commandInspect } from './command_inspect.js';
import { commandPokedex } from './command_pokedex.js';
export function getCommands() {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Lists 20 locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Lists previous 20 locations",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Lists pokemon in provided location",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Attempts to catch a pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspects a pokemon in users pokedex",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Lists pokemon in users pokedex",
            callback: commandPokedex
        }
    };
}
export function initState() {
    const commands = getCommands();
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });
    const state = {
        commands: commands,
        rl: rl, pokeAPI: new PokeAPI(new Cache(2000)),
        pokeDex: {},
        nextLocationsURL: "https://pokeapi.co/api/v2/location-area/",
        prevLocationsURL: null
    };
    return state;
}
