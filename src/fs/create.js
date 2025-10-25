import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { writeFile } from "fs/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const create = async () => {
  const filePath = join(currentDir, "files", "fresh.txt");
  const content = "I am fresh and young";

  try {
    await writeFile(filePath, content, { flag: "wx" });
  } catch (error) {
    if (error.code === "EEXIST") {
      throw new Error("FS operation failed");
    } else {
      throw error;
    }
  }
};

await create();
