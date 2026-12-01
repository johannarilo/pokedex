import { State } from "./state.js";

export async function startREPL(state: State) {
  const r1 = state.readline;
  r1.prompt();

  r1.on("line", async (command) => {
    const words: string[] = cleanInput(command);
    if (!words.length) {
      r1.prompt();
      return;
    }

    const cmdName = words[0];
    const args = words.slice(1);

    const cmd = state.commands[cmdName];

    if (cmd)
      try {
        await cmd.callback(state, ...args);
      } catch (e) {
        console.log((e as Error).message);
      }
    else
      console.log(`Unknown command: "${cmdName}". Type "help" for a list of commands.`);

    r1.prompt();
  });
}

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(" ").filter(word => word !== "");
}
