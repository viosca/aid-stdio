#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execSync } = require("child_process");

const ROOT_DIR = path.resolve(__dirname, "..");
const SRC_MP = path.join(ROOT_DIR, "src", "aid-mp.js");
const SRC_CONTAINER = path.join(ROOT_DIR, "src", "container.js");
const SRC_DICT = path.join(ROOT_DIR, "src", "aid-dict.js");
const SRC_STDIO = path.join(ROOT_DIR, "src", "stdio.js");
const OUT_LIB = path.join(ROOT_DIR, "library-aid-stdio.js");
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "package.json"), "utf8"));

let gitHash = "dev";
try {
    gitHash = execSync("git rev-parse --short HEAD", { cwd: ROOT_DIR, stdio: ["ignore", "pipe", "ignore"] })
        .toString()
        .trim() || "dev";
} catch (_) {}

const buildTime = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
const mpCode = fs.readFileSync(SRC_MP, "utf8");
const containerCode = fs.readFileSync(SRC_CONTAINER, "utf8");
const dictCode = fs.readFileSync(SRC_DICT, "utf8");
const stdioCode = fs.readFileSync(SRC_STDIO, "utf8");

const banner = [
    "// ============================================================================",
    `// AID-Stdio Shared I/O & Multiplayer Library — Ver.${pkg.version} (${gitHash})`,
    `// Built: ${buildTime}`,
    "// Author: Randy Viosca (@Random_Variable on AI Dungeon) | License: MIT",
    "// ============================================================================",
    `var AID_STDIO_VERSION = ${JSON.stringify(pkg.version)};`,
    `var AID_STDIO_GIT_HASH = ${JSON.stringify(gitHash)};`,
    `var AID_STDIO_TIMESTAMP = ${JSON.stringify(buildTime)};`,
    ""
].join("\n");

const bundle = `${banner}\n${mpCode.trimEnd()}\n\n${containerCode.trimEnd()}\n\n${dictCode.trimEnd()}\n\n${stdioCode.trimEnd()}\n`;
new vm.Script(bundle, { filename: "library-aid-stdio.js" });
fs.writeFileSync(OUT_LIB, bundle, "utf8");

const lines = bundle.split(/\r?\n/).length;
const kb = (Buffer.byteLength(bundle, "utf8") / 1024).toFixed(1);
console.log(`Built library-aid-stdio.js (${lines} lines, ${kb} KB) — Ver.${pkg.version} (${gitHash})`);
