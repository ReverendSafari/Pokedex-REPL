export function cleanInput(str) {
    if (str === undefined || str.trim() === "") {
        const emptyArr = [];
        return emptyArr;
    }
    const splitStr = str.trim().toLowerCase().split(" ");
    return splitStr;
}
export async function startREPL(state) {
    const rl = state.rl;
    const commands = state.commands;
    rl.prompt();
    rl.on("line", async (input) => {
        const cleanedInput = cleanInput(input);
        if (cleanedInput.length === 0) {
            rl.prompt();
            return;
        }
        const [name, ...args] = cleanedInput;
        const command = commands[name];
        if (!command) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }
        if (command) {
            try {
                await command.callback(state, ...args);
                console.log("");
            }
            catch (err) {
                if (err instanceof Error) {
                    console.log(err.message);
                }
            }
        }
        rl.prompt();
    });
}
