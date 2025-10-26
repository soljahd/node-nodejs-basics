import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { createReadStream, createWriteStream } from "fs";
import { access, constants } from "fs/promises";
import { createGzip } from "zlib";
import { pipeline } from "stream/promises";

const currentDir = dirname(fileURLToPath(import.meta.url));

const compress = async () => {
  const srcFile = join(currentDir, "files", "fileToCompress.txt");
  const destFile = join(currentDir, "files", "archive.gz");

  try {
    await access(srcFile, constants.F_OK);
    await pipeline(
      createReadStream(srcFile),
      createGzip(),
      createWriteStream(destFile)
    );
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await compress();
