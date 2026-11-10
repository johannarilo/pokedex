import { State } from "./state.js";

export function startREPL(state: State) {
  const r1 = state.readline;
  r1.prompt();

  r1.on("line", async (command) => {
    const words: string[] = cleanInput(command);
    if (!words.length) {
      r1.prompt();
      return;
    }

    const cmdName = words[0];
    // const commands = state.commands;
    const cmd = state.commands[cmdName];

    if (cmd)
      try {
        cmd.callback(state);
      } catch (err) {
        if (err instanceof Error)
          console.log(err.message);
      }
    else
      console.log(`Unknown command: "${cmdName}". Type "help" for a list of commands.`);

    r1.prompt();
  });
}

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(" ").filter(word => word !== "");
}