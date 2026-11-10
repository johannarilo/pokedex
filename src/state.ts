import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string;
  prevLocationsURL: string;
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => Promise<void>;
}

export function initState(): State {
  const r1 = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'Pokedex > ',
  });

  const cmds = getCommands();



  return {
    readline: r1,
    commands: cmds,
    pokeapi: new PokeAPI(),
    nextLocationsURL: "",
    prevLocationsURL: "",
  };
}