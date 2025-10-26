import { argv } from "process";

const parseArgs = () => {
  const cliArgs = argv.slice(2);
  const result = [];

  for (let i = 0; i < cliArgs.length; i += 2) {
    const propName = cliArgs[i].replace(/^--/, "");
    const value = cliArgs[i + 1];
    result.push(`${propName} is ${value}`);
  }

  console.log(result.join(", "));
};

parseArgs();
