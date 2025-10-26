import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { pipeline } from "stream/promises";
import { createReadStream } from "fs";
import { createHash } from "crypto";

const currentDir = dirname(fileURLToPath(import.meta.url));

const calculateHash = async () => {
  const filePath = join(currentDir, "files", "fileToCalculateHashFor.txt");

  const hash = createHash("sha256");

  try {
    await pipeline(createReadStream(filePath), hash);
    const hexHash = hash.digest("hex");
    console.log(hexHash);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await calculateHash();
