import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { spawn } from "child_process";

const currentDir = dirname(fileURLToPath(import.meta.url));

const spawnChildProcess = async (args) => {
  const scriptPath = join(currentDir, "files", "script.js");

  const child = spawn("node", [scriptPath, ...args], {
    stdio: ["pipe", "pipe", "inherit"],
  });

  process.stdin.pipe(child.stdin);
  child.stdout.pipe(process.stdout);

  child.on("error", (err) => {
    console.error("child process error:", err);
  });

  child.on("exit", (code) => {
    console.log(`child process exited with code ${code}`);
  });
};

// Put your arguments in function call to test this functionality
spawnChildProcess(["someArgument1", "someArgument2"]);
