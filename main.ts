import { writeFileSync } from "node:fs";

const line = "Safer to ship Friday while it's fresh in my head. By Monday I'll have no idea how it works, and that's when it gets dangerous.";

writeFileSync("/output/entry.txt", line);
