import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { PokeCache } from "./pokecache.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  interface: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const readLine = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "pokedex > ",
  });

  const allCommands = getCommands();

  const pokeAPI = new PokeAPI(new PokeCache(300_000));

  return {
    interface: readLine,
    commands: allCommands,
    pokeAPI: pokeAPI,
    pokedex: {},
  };
}
