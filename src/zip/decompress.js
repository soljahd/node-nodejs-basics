import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { createReadStream, createWriteStream } from "fs";
import { access, constants } from "fs/promises";
import { createGunzip } from "zlib";
import { pipeline } from "stream/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const decompress = async () => {
  const srcFile = join(currentDir, "files", "archive.gz");
  const destFile = join(currentDir, "files", "fileToCompress.txt");

  try {
    await access(srcFile, constants.F_OK);
    await pipeline(
      createReadStream(srcFile),
      createGunzip(),
      createWriteStream(destFile)
    );
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await decompress();
