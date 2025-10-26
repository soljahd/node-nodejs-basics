import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { createWriteStream } from "fs";
import { pipeline } from "stream/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const write = async () => {
  const filePath = join(currentDir, "files", "fileToWrite.txt");

  console.log("Enter text to write to file (press ctrl+c to exit):");

  try {
    const writeStream = createWriteStream(filePath, { flags: "w" });
    await pipeline(process.stdin, writeStream);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await write();
