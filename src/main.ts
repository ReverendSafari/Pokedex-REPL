// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { initState, type State } from "./state.js";

async function main() {
  const state: State = initState();
  
  try {
    await startREPL(state);
  } catch(err) {
    console.log("Error starting REPL");
  }
}

main();