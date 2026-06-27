import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(here, "..");
const validator = path.join(skillRoot, "scripts", "validate-course.mjs");
const starter = path.join(skillRoot, "assets", "course-starter");
const result = spawnSync(process.execPath, [validator, starter], { encoding: "utf8" });
if (result.status !== 0) {
  console.error(result.stdout);
  console.error(result.stderr);
  process.exit(result.status);
}
console.log(result.stdout.trim());
