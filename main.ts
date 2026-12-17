import { mkdirSync, writeFileSync } from "node:fs";

const message = `Dad just opened my door for the fourth time at 2 AM to "even out" the cake, and "HAPPY BIRTHDAY" is down to "HA."`;

if (process.argv.includes("--preview")) {
  console.log(message);
} else {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", message, "utf8");
}
