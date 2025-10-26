import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { readdir, access, constants } from "fs/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const list = async () => {
  const folderPath = join(currentDir, "files");

  try {
    await access(folderPath, constants.F_OK);
    const list = await readdir(folderPath);
    console.log(list);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await list();
