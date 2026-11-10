import { State } from "./state.js";

export async function commandMapForward(state: State) {
  const areas = await state.pokeapi.fetchLocations(state.nextLocationsURL);
  state.nextLocationsURL = areas.next;
  state.prevLocationsURL = areas.previous;

  for (const area of areas.results)
    console.log(area.name);
}

export async function commandMapBack(state: State) {
  if (!state.prevLocationsURL) {
    throw new Error("you're on the first page");
  }

  const areas = await state.pokeapi.fetchLocations(state.prevLocationsURL);

  state.nextLocationsURL = areas.next;
  state.prevLocationsURL = areas.previous;

  for (const area of areas.results)
    console.log(area.name);
}