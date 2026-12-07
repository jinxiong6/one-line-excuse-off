import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One excuse, at most 180 characters, for breaking something in production:
// it names a recognisable piece of production (the 2 a.m. deploy canary),
// gives the detail that makes it sound true (the canary was a test account
// holding production credentials), and keeps the deadpan nerve of a system
// that is not sorry enough (the rollback worked, so nothing broke that
// wasn't already broken).
const EXCUSE =
  "The 2 a.m. deploy passed canary because the canary was a test account with production credentials \u2014 the rollback worked, so nothing broke that wasn't already broken.";

// Runtime guard: the entry must stay a single non-empty line within the
// 180-character limit. Fail loudly instead of writing a bad entry.
if (EXCUSE.length === 0 || EXCUSE.length > 180 || EXCUSE.includes("\n")) {
  throw new Error("invalid excuse: must be a single non-empty line of at most 180 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");

// Verify the write: read the entry back and confirm it matches exactly.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt does not match the excuse");
}
