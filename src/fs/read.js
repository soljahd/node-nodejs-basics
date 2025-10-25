import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { readFile, access, constants } from "fs/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const read = async () => {
  const filePath = join(currentDir, "files", "fileToRead.txt");

  try {
    await access(filePath, constants.F_OK);
    const content = await readFile(filePath, { encoding: "utf8" });
    console.log(content);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await read();
