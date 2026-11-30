import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(projectRoot, "framework.css");
const outputDirectory = resolve(projectRoot, "dist");
const output = resolve(outputDirectory, "life-css.css");

await mkdir(outputDirectory, { recursive: true });
await copyFile(source, output);
process.stdout.write(`Built ${output}\n`);
