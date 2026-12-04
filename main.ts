import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const headline =
  "Crypto Dies as It Lived: Unexplained, Unregulated, Unmourned";

// Guard the gate before writing: the entry must be UTF-8 text of 1-200
// characters, not only whitespace, and a single line. Fail loudly instead
// of shipping invalid text.
if (
  headline.trim().length === 0 ||
  headline.length > 200 ||
  headline.includes("\n")
) {
  throw new Error(`invalid entry: ${headline.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), headline, "utf8");
