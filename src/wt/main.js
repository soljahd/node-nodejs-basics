import { fileURLToPath } from "url";
import { dirname, join } from "path";
import os from "os";
import { Worker } from "worker_threads";
import { once } from "events";

const currentDir = dirname(fileURLToPath(import.meta.url));

const performCalculations = async () => {
  const workerPath = join(currentDir, "worker.js");
  const numCPUs = os.cpus().length;
  const workers = [];

  for (let i = 0; i < numCPUs; i += 1) {
    const worker = new Worker(workerPath);
    const valueToSend = 10 + i;

    const result = Promise.race([
      once(worker, "message").then(([msg]) => msg),
      once(worker, "error").then(() => ({ status: "error", data: null })),
    ]);

    worker.postMessage(valueToSend);
    workers.push(result);
  }

  const allResults = await Promise.all(workers);
  console.log(allResults);
};

await performCalculations();
