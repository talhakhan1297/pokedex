import { createInterface } from "node:readline";
import { getCommands } from "./commands.js";
import { State } from "./state.js";

export function startREPL(state: State) {
  state.interface.prompt();

  state.interface.on("line", (input) => {
    const array = cleanInput(input);
    if (array.length === 0) {
      state.interface.prompt();
      return;
    }
    const command = array[0];

    if (Object.hasOwn(state.commands, command)) {
      state.commands[command]!.callback(state);
    }

    state.interface.prompt();
  });
}

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((str) => str.length > 0);
}
