import { State } from "./state.js";

export async function commandExplore(
  state: State,
  ...args: string[]
): Promise<void> {
  const name = args[0];
  console.log(`Exploring ${name}...`);

  const locationData = await state.pokeAPI.fetchLocation(name);

  console.log("Found Pokemon:");

  locationData.pokemon_encounters.forEach((encounter) =>
    console.log(`- ${encounter.pokemon.name}`),
  );
}
