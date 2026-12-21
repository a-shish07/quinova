import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const wasmDirectory = resolve("node_modules/@next/swc-wasm-nodejs");

if (!existsSync(wasmDirectory)) {
  console.error(
    "@next/swc-wasm-nodejs is required because the native Next.js SWC binary is blocked on this machine."
  );
  process.exit(1);
}

const [command, ...argumentsFromScript] = process.argv.slice(2);

if (!command) {
  console.error("Usage: node scripts/next-wasm.mjs <dev|build> [...args]");
  process.exit(1);
}

const child = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", command, "--webpack", ...argumentsFromScript],
  {
    env: {
      ...process.env,
      NEXT_TEST_WASM: "1",
      NEXT_TEST_WASM_DIR: wasmDirectory,
    },
    stdio: "inherit",
  }
);

child.on("error", (error) => {
  console.error(error);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  process.exitCode = signal ? 1 : (code ?? 1);
});
