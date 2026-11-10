import { CLICommand } from "./command.js";


export function commandHelp(commands: Record<string, CLICommand>) {
  console.log();
  console.log("Welcome to the Pokedex!\nUsage:\n");
  // for (const command in commands) {
  //   console.log(`${command}: ${commands[command].description}`);
  // }
  for (const cmd of Object.values(commands)) {
    console.log(`${cmd.name}: ${cmd.description}`);
  }
  console.log();
}