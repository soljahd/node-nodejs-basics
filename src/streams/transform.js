import { pipeline } from "stream/promises";
import { Transform } from "stream";

const transform = async () => {
  const reverseTransform = new Transform({
    transform(chunk, _encoding, callback) {
      const reversedText = chunk
        .toString()
        .replace(/[\r\n]/g, "")
        .split("")
        .reverse()
        .join("");
      this.push(reversedText);
      this.push("\n");
      callback();
    },
  });

  console.log("Enter text to write it reversed (press ctrl+c to exit):");

  try {
    await pipeline(process.stdin, reverseTransform, process.stdout);
  } catch (error) {
    throw error;
  }
};

await transform();
