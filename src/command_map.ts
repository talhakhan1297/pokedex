import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  await mapUtil(state, state.nextLocationsURL);
}

export async function commandMapB(state: State): Promise<void> {
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  await mapUtil(state, state.prevLocationsURL);
}

async function mapUtil(state: State, url?: string): Promise<void> {
  const shallowLocations = await state.pokeAPI.fetchLocations(url);

  shallowLocations.results.forEach((location) => console.log(location.name));

  state.nextLocationsURL = shallowLocations.next;
  state.prevLocationsURL = shallowLocations.previous;
}
