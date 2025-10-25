import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { rename as fsRename, access, constants } from "fs/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const rename = async () => {
  const srcFile = join(currentDir, "files", "wrongFilename.txt");
  const destFile = join(currentDir, "files", "properFilename.md");

  try {
    await access(srcFile, constants.F_OK);
    try {
      await access(destFile, constants.F_OK);
      throw new Error("FS operation failed");
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }
    await fsRename(srcFile, destFile);
  } catch {
    throw new Error("FS operation failed");
  }
};

await rename();
