import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { rm, access, constants } from "fs/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const remove = async () => {
  const filePath = join(currentDir, "files", "fileToRemove.txt");

  try {
    await access(filePath, constants.F_OK);
    await rm(filePath);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await remove();
