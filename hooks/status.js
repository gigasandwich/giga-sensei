#!/usr/bin/env node
// giga-sensei session-start line.
//
// Prints one short line (added to the session context) when the project has an approved
// roadmap in .giga-sensei/ROADMAP.md, plus a count of chunks you do not own yet. Silent otherwise.
// Any failure prints nothing: this hook must never get in the way.

const fs = require("fs");
const path = require("path");

function readStdin() {
  try {
    return fs.readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

function read(file) {
  try {
    return fs.readFileSync(file, "utf8").replace(/\r/g, "");
  } catch {
    return null;
  }
}

// New location (.giga-sensei/<name>) first, then the pre-rename one, so old setups keep working.
let usedLegacy = false;
function readNew(cwd, name, legacy) {
  const fresh = read(path.join(cwd, ".giga-sensei", name));
  if (fresh !== null) return fresh;
  const old = read(path.join(cwd, ...legacy));
  if (old !== null) usedLegacy = true;
  return old;
}

function main() {
  let cwd = process.cwd();
  try {
    const input = JSON.parse(readStdin());
    if (input && typeof input.cwd === "string" && input.cwd) cwd = input.cwd;
  } catch {
    // fall back to process.cwd()
  }

  const parts = [];
  const outdated = [];

  const roadmap = readNew(cwd, "ROADMAP.md", [".learn", "ROADMAP.md"]);
  if (roadmap && /^status:\s*approved\s*$/m.test(roadmap)) {
    const topicMatch = roadmap.match(/^topic:\s*(.+)$/m);
    const topic = topicMatch ? topicMatch[1].trim().replace(/^["']|["']$/g, "") : "your roadmap";
    const total = (roadmap.match(/^- \[[ xX]\]\s+\d+\.\s/gm) || []).length;
    const done = (roadmap.match(/^- \[[xX]\]\s+\d+\.\s/gm) || []).length;
    if (total > 0 && done < total) parts.push(`"${topic}", chapter ${done + 1}/${total}`);
    else if (total > 0) parts.push(`"${topic}" finished, try /giga-sensei:quiz`);
    if (total > 0 && !/^- \[[ xX]\]\s+\d+\.\s+(Foundation|Project)\b/m.test(roadmap)) outdated.push("roadmap");
  }

  const configText = readNew(cwd, "config.json", [".claude", "giga-sensei.json"]);
  if (configText) {
    try {
      const config = JSON.parse(configText);
      if (config && typeof config === "object" && !("interests" in config)) outdated.push("config");
      if (config && config.upgrade === "skipped") outdated.length = 0;
    } catch {
      // unreadable config: leave it alone
    }
  }
  if (usedLegacy) outdated.push("file locations");
  if (outdated.length > 0) {
    parts.push(`new features available, your ${outdated.join(", ")} ${outdated.length > 1 ? "are" : "is"} from an older version: offer one upgrade (see Upgrade check in the tutor style)`);
  }

  const ownership = readNew(cwd, "ownership.md", [".learn", "ownership.md"]);
  if (ownership) {
    const gaps = (ownership.match(/(understood:\s*(no|partly)|:\s*(partly|not yet))\b/gi) || []).length;
    if (gaps > 0) parts.push(`${gaps} chunk${gaps === 1 ? "" : "s"} not owned yet`);
  }

  if (parts.length > 0) process.stdout.write(`giga-sensei: ${parts.join(", ")}\n`);
}

try {
  main();
} catch {
  // silent
}
