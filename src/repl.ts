import { createInterface } from "readline";
import { getCommands } from "./commands.js";

export function cleanInput(input: string): string[] {
  // return input.trim().split(" ").map(s => s.toLowerCase()).filter(s => s !== "");

  return input.toLowerCase().trim().split(" ").filter(word => word !== "");
}

export function startREPL() {
  const r1 = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'Pokedex > ',
  });

  r1.prompt();

  r1.on("line", async (command) => {
    const cmds: string[] = cleanInput(command);
    if (!cmds.length) {
      r1.prompt();
      return;
    }

    const cmdName = cmds[0];
    const commands = getCommands();
    const cmd = commands[cmdName];

    if (cmd)
      try {
        cmd.callback(commands);
      } catch (err) {
        if (err instanceof Error)
          console.log(err.message);
      }
    else
      console.log("Unknown command");

    r1.prompt();
  });
}