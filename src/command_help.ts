import { State } from "./state.js";

export async function commandHelp(state: State): Promise<void> {
  const usageArray: string[] = [];

  for (const [_, command] of Object.entries(state.commands)) {
    usageArray.push(`${command.name}: ${command.description}`);
  }

  const usageString = usageArray.join("\n");

  console.log("Welcome to the Pokedex!");
  console.log("Usage: \n");
  console.log(usageString);
}
