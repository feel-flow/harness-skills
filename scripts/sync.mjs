#!/usr/bin/env node
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = resolve(root, "skills");

function getArg(name) {
  const index = process.argv.indexOf(name);
  return index === -1 ? null : process.argv[index + 1];
}

const targetArg = getArg("--target");

if (!targetArg) {
  console.error("Usage: node scripts/sync.mjs --target <skills-directory>");
  process.exit(1);
}

const target = resolve(process.cwd(), targetArg);
await mkdir(target, { recursive: true });

const entries = await readdir(skillsDir, { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  const source = resolve(skillsDir, entry.name);
  const destination = resolve(target, entry.name);
  await rm(destination, { recursive: true, force: true });
  await cp(source, destination, { recursive: true });
  console.log(`synced ${entry.name} -> ${destination}`);
}

