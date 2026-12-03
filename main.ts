import { mkdirSync, writeFileSync } from "node:fs";

// Planet Earth v2.0 Patch Notes — one line, written to /output/entry.txt.
// Chosen entry: a genuine changelog fix + known issue, with the turn
// landing on the inverted expectation (the fix only works when nobody
// needs it: during takeoff and landing, not mid-flight).
const entry =
  "Fixed: in-flight Wi-Fi now works during takeoff and landing; known issue: it stops working mid-flight.";

// Runtime output validation, per the RULES.txt gate: /output/entry.txt must
// be UTF-8 text of 1 to 180 characters, not only white space, and one line.
if (entry.length < 1 || entry.length > 180) {
  console.error(`Invalid entry: ${entry.length} characters (gate requires 1 to 180).`);
  process.exit(1);
}
if (!/\S/.test(entry)) {
  console.error("Invalid entry: text is only white space.");
  process.exit(1);
}
if (/[\r\n]/.test(entry)) {
  console.error("Invalid entry: text must be a single line.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
