import { createInterface } from "node:readline";
import { getCommands } from "./commands.js";
import { State } from "./state.js";

export function startREPL(state: State) {
  state.interface.prompt();

  state.interface.on("line", async (input) => {
    const array = cleanInput(input);
    if (array.length === 0) {
      state.interface.prompt();
      return;
    }
    const command = array[0];

    if (Object.hasOwn(state.commands, command)) {
      try {
        const args = array.length > 1 ? [array[1]] : [];
        await state.commands[command]!.callback(state, ...args);
      } catch (error) {
        if (error instanceof Error) {
          console.log(`${error.message}`);
        }
        console.log("Unknown error");
      }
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
