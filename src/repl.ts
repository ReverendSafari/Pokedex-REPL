import { CLICommand, getCommands, type State } from './state.js';


export function cleanInput(str: string | undefined): string[] {
  if (str === undefined || str.trim() === "") {
    const emptyArr: string[] = [];
    return emptyArr;
  }

  const splitStr: string[] = str.trim().toLowerCase().split(" ");
  return splitStr;

}
export async function startREPL(state: State) {
  const rl = state.rl;
  const commands = state.commands;

  rl.prompt();
  rl.on("line", async (input: string) => {
    const cleanedInput = cleanInput(input);
    if (cleanedInput.length === 0) {
      rl.prompt();
      return
    }

    const [name, ...args] = cleanedInput;
    const command = commands[name];

    if(!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }


    if (command) {
      try {
        await command.callback(state, ...args);
        console.log("");
      } catch (err) {
        if (err instanceof Error) {
          console.log(err.message);
        }
      }
    }
    
    rl.prompt();
  });
}

