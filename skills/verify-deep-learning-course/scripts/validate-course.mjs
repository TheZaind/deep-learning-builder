import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const pluginRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const validator = path.join(pluginRoot, "skills", "build-duo-style-learning-ui", "scripts", "validate-course.mjs");
const result = spawnSync(process.execPath, [validator, process.argv[2] || ""], { stdio: "inherit" });
process.exit(result.status ?? 1);
