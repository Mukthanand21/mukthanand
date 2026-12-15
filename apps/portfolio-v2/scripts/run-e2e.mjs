import { spawnSync } from "node:child_process";
import { createServer } from "node:net";

const port = await new Promise((resolve, reject) => {
  const server = createServer();
  server.once("error", reject);
  server.listen(0, "127.0.0.1", () => {
    const address = server.address();
    if (!address || typeof address === "string") {
      server.close(() =>
        reject(new Error("Could not allocate a preview port.")),
      );
      return;
    }

    server.close((error) => {
      if (error) reject(error);
      else resolve(address.port);
    });
  });
});

const result = spawnSync("playwright", ["test"], {
  env: { ...process.env, PLAYWRIGHT_PREVIEW_PORT: String(port) },
  stdio: "inherit",
});

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
