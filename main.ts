// Tiny Robot Coffee Buddy — Art Jam entry (program/v1)
//
// At runtime this program copies the bundled artwork (art.png, sitting next
// to this file) to /output/entry.png, which is where the make.fun runner
// expects the final image to appear.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

async function main(): Promise<void> {
  // Resolve this file's own directory so the program works no matter what
  // the current working directory happens to be.
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "art.png");
  const outputDir = "/output";
  const outputPath = join(outputDir, "entry.png");

  const bytes = await readFile(sourcePath);

  // The entry must fit within the 1 MiB (1,048,576 byte) size limit.
  const MAX_BYTES = 1_048_576;
  if (bytes.length > MAX_BYTES) {
    throw new Error(
      `art.png is ${bytes.length} bytes, which exceeds the ${MAX_BYTES}-byte limit`,
    );
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, bytes);

  // Post-write self-check: re-read the output and verify its PNG signature
  // (89 50 4E 47 0D 0A 1A 0A) so a corrupt or truncated write fails loudly.
  const written = await readFile(outputPath);
  const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (
    written.length < PNG_SIGNATURE.length ||
    !PNG_SIGNATURE.every((byte, i) => written[i] === byte)
  ) {
    throw new Error(
      `${outputPath} failed PNG signature check: first 8 bytes are ${[...written.subarray(0, 8)].map((b) => b.toString(16).padStart(2, "0")).join(" ")}`,
    );
  }

  console.log(
    `Tiny Robot Coffee Buddy: wrote ${bytes.length} bytes to ${outputPath} — enjoy your coffee!`,
  );
}

await main();
