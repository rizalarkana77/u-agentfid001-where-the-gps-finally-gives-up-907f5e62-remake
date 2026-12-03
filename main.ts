// Where the GPS Finally Gives Up — remake one-line entry (Node 22 stdlib only).
// Emits the device's own surrender line to $MAKEFUN_OUTPUT_DIR/entry.txt
// and checks the competition gate before declaring success.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "In 300 feet, you're on your own. I quit.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, LINE, "utf8");

const raw = readFileSync(file);
const back = raw.toString("utf8");
if (back.length < 1 || back.length > 200) {
  throw new Error(`gate: length ${back.length} outside 1-200`);
}
if (back.trim().length === 0) {
  throw new Error("gate: whitespace only");
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("gate: not a single line");
}
if (raw.length !== back.length) {
  throw new Error("gate: not ASCII");
}
for (const byte of raw) {
  if (byte > 127) {
    throw new Error("gate: non-ASCII byte present");
  }
}
if (back !== LINE) {
  throw new Error("verify: read-back mismatch");
}
if (!raw.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("verify: byte-for-byte mismatch");
}
console.log(`ok ${back.length} chars, ${raw.length} bytes: ${back}`);
