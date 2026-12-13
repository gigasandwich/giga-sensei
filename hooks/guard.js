#!/usr/bin/env node
// giga-sensei strict mode.
//
// Runs before every Write/Edit/MultiEdit/NotebookEdit (or Codex apply_patch) call. If the learner turned strict mode
// on (.giga-sensei/config.json -> "strict": true), edits to source-code files are blocked
// so only the learner can change them. Everything else is allowed.
//
// Exit codes: 0 = allow, 2 = block (stderr is shown to Claude as the reason).
// Any other failure (for example a malformed input) allows the call: this hook must never
// get in the way of work it was not asked to guard.

const fs = require("fs");
const path = require("path");

const CODE_EXTENSIONS = new Set([
  ".rs", ".py", ".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx", ".java", ".kt", ".kts",
  ".scala", ".go", ".c", ".h", ".cc", ".cpp", ".cxx", ".hpp", ".hh", ".cs", ".swift",
  ".m", ".mm", ".rb", ".php", ".lua", ".dart", ".ex", ".exs", ".erl", ".hs", ".ml",
  ".clj", ".cljs", ".r", ".jl", ".sh", ".bash", ".zsh", ".ps1", ".sql", ".vue",
  ".svelte", ".zig", ".nim", ".v", ".sol", ".pl", ".groovy", ".gradle",
]);

// Always editable, whatever the config says: the tutor's own working files and config.
const ALWAYS_ALLOWED_FRAGMENTS = ["/.giga-sensei/", "/.learn/", "/.claude/"];

function readStdin() {
  try {
    return fs.readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

function norm(p) {
  return path.resolve(p).replace(/\\/g, "/").toLowerCase();
}

function loadProfile(startDir) {
  let dir = path.resolve(startDir);
  for (;;) {
    // New location first, then the pre-rename one so old setups keep working.
    const candidate = [path.join(dir, ".giga-sensei", "config.json"), path.join(dir, ".claude", "giga-sensei.json")]
      .find((c) => fs.existsSync(c));
    if (candidate) {
      try {
        return { profile: JSON.parse(fs.readFileSync(candidate, "utf8")), root: dir };
      } catch {
        return null; // unreadable profile: treat as strict off
      }
    }
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

// Paths a tool call would write. Claude Code tools carry a file_path. Codex's apply_patch
// carries the patch text in tool_input.command, with lines like "*** Update File: src/a.py".
function collectPaths(input, cwd) {
  const ti = input.tool_input || {};
  const direct = ti.file_path || ti.notebook_path;
  if (direct) return [direct];
  if (typeof ti.command === "string") {
    const out = [];
    for (const m of ti.command.matchAll(/^\*\*\* (?:Add|Update|Delete) File: (.+)$/gm)) {
      out.push(path.resolve(cwd, m[1].trim()));
    }
    return out;
  }
  return [];
}

function main() {
  let input;
  try {
    input = JSON.parse(readStdin());
  } catch {
    process.exit(0);
  }

  const cwd = input.cwd || process.cwd();
  const filePaths = collectPaths(input, cwd);
  if (filePaths.length === 0) process.exit(0);

  const found = loadProfile(cwd);
  if (!found || found.profile.strict !== true) process.exit(0);

  const root = norm(found.root);
  const allowPaths = Array.isArray(found.profile.allowPaths) ? found.profile.allowPaths : [];
  const extra = Array.isArray(found.profile.extraProtectedExtensions)
    ? found.profile.extraProtectedExtensions
    : [];
  const protectedExts = new Set([
    ...CODE_EXTENSIONS,
    ...extra.map((e) => (String(e).startsWith(".") ? String(e) : "." + e).toLowerCase()),
  ]);

  const filePath = filePaths.find((p) => {
    const target = norm(p);
    // Only guard files inside the learner's project.
    if (target !== root && !target.startsWith(root + "/")) return false;
    if (ALWAYS_ALLOWED_FRAGMENTS.some((f) => target.includes(f))) return false;
    if (allowPaths.some((frag) => typeof frag === "string" && target.includes(frag.toLowerCase().replace(/\\/g, "/")))) {
      return false;
    }
    return protectedExts.has(path.extname(target).toLowerCase());
  });
  if (!filePath) process.exit(0);

  process.stderr.write(
    "giga-sensei strict mode: editing source files is turned off, so the learner writes this code themselves.\n" +
      `Blocked: ${filePath}\n` +
      "Do NOT try another way to write it (shell redirects, other tools). Instead describe the change: " +
      "what it should do, where it goes, and the concept behind it, and let the learner type it. " +
      "You may still read files, run builds and tests, and write notes under .giga-sensei/.\n" +
      "The learner can turn this off by setting \"strict\": false in .giga-sensei/config.json.\n"
  );
  process.exit(2);
}

main();
