import { State } from "./state.js";

export function commandHelp(state: State) {
  const usageArray: string[] = [];

  for (const [_, command] of Object.entries(state.commands)) {
    usageArray.push(`${command.name}: ${command.description}`);
  }

  const usageString = usageArray.join("\n");

  console.log(`
Welcome to the Pokedex!
Usage:

${usageString}
    `);
}
