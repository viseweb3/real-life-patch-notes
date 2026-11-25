// Real-Life Patch Notes: The Comedy Changelog
// Writes one one-line patch note (129 chars, <=160) to /output/entry.txt.
// Deterministic: no randomness, no network, no environment secrets.
// The bug: the doorway effect — walking through a doorway wipes the
// reason you entered the room, as if memory were freed on crossing
// a boundary. A software bug, in the body, stated as a shipped fix.
// Revision: added the second sentence ("Memory now persists across
// thresholds.") so the note reads as a fix that actually shipped —
// terse engineering register, "thresholds" doing double duty for a
// door threshold and a software threshold — and uses the 160-char
// budget better instead of stopping at 90 chars. Every word works:
// version, bug, trigger (doorway), victim (the reason you entered),
// and the fix. No padding, no setup the punchline does not need.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY =
  "v2.2.0: Fixed bug where walking through a doorway deleted the reason you entered the room. Memory now persists across thresholds.";

function main(): void {
  // Every output readable by every user (mode 0644), folders 0755.
  process.umask(0o022);
  mkdirSync("/output", { recursive: true, mode: 0o755 });
  writeFileSync("/output/entry.txt", ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync("/output/entry.txt", 0o644);
  console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
}

main();
