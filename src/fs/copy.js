import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { cp, access, constants } from "fs/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const copy = async () => {
  const srcDir = join(currentDir, "files");
  const destDir = join(currentDir, "files_copy");

  try {
    await access(srcDir, constants.F_OK);
    try {
      await access(destDir, constants.F_OK);
      throw new Error("FS operation failed");
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }
    await cp(srcDir, destDir, { recursive: true });
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await copy();
