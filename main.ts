import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Crushed salt-and-vinegar chips on cold rice pudding give the creamy sweetness a crunch and one sharp slap, like a lullaby with one honest drum solo.";
// Ensure the output directory exists before writing the entry.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
