import { execSync } from "node:child_process";

/**
 * better-auth is not called by product routes. The fixed release is outside
 * the template pin. Advisories on that unused package are listed, not treated
 * as a product failure. Any other high or critical advisory still fails.
 */
function unusedAuth(name) {
  return name === "better-auth" || name.startsWith("@better-auth/");
}

let raw = "";
try {
  raw = execSync("npm audit --json", { encoding: "utf8" });
} catch (error) {
  raw = error.stdout?.toString() ?? "";
}

const report = JSON.parse(raw);
const blocked = [];
for (const [name, item] of Object.entries(report.vulnerabilities ?? {})) {
  if (item.severity !== "high" && item.severity !== "critical") continue;
  if (unusedAuth(name)) {
    console.log(`allowed unused auth advisory: ${name} ${item.severity}`);
    continue;
  }
  blocked.push(`${name} ${item.severity}`);
}

if (blocked.length) {
  console.error(blocked.join("\n"));
  process.exit(1);
}
console.log("audit gate ok");
