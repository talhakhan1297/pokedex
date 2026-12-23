import { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  const name = args[0];
  console.log(`Throwing a Pokeball at ${name}...`);

  const pokemonData = await state.pokeAPI.fetchPokemon(name);

  const minXpNeededToCapture = pokemonData.base_experience / 4;
  const xpApplied = getRandomInt(pokemonData.base_experience);

  if (xpApplied >= minXpNeededToCapture) {
    console.log(`${name} was caught!`);
    state.pokedex[name] = pokemonData;
    return;
  }

  console.log(`${name} escaped!`);
}

function getRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}
