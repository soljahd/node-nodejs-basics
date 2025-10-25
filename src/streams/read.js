import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { createReadStream } from "fs";
import { pipeline } from "stream/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const read = async () => {
  const filePath = join(currentDir, "files", "fileToRead.txt");

  try {
    const readStream = createReadStream(filePath, { encoding: "utf8" });
    await pipeline(readStream, process.stdout);
    console.error("\n");
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await read();
