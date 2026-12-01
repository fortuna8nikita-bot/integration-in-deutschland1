import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const result = spawnSync(
  process.execPath,
  ["--experimental-strip-types", "--test", join(root, "src/lib/i18n-parity.test.ts")],
  { stdio: "inherit" },
);
process.exit(result.status ?? 1);
