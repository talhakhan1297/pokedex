import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapB } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex.",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message.",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description:
        "Displays the names of 20 location areas in the Pokemon world. Each subsequent call displays the next 20 locations.",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description:
        "Displays the names of 20 location areas in the Pokemon world. Each subsequent call displays the previous 20 locations.",
      callback: commandMapB,
    },
    explore: {
      name: "explore",
      description:
        "Takes location name as argument and displays the names of encountered pokemons in that location.",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description:
        "It takes the name of a Pokemon as an argument and tries to catch it, success is random.",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description:
        "It takes the name of a Pokemon and prints the name, height, weight, stats and type(s) of the Pokemon.",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description:
        "Prints a list of all the names of the Pokemon the user has caught.",
      callback: commandPokedex,
    },
  };
}
