import { mkdirSync, writeFileSync } from "node:fs";

const message = `Dad just opened my door for the fourth time at 2 AM and whispered “ooh, pizza” to the empty box he put back the first time.`;

function validateMessage(text: string): void {
  if (!text.trim()) {
    throw new Error("The entry cannot be blank.");
  }
  if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(text)) {
    throw new Error("The entry must fit on one line.");
  }
  if ([...text].length > 180) {
    throw new Error("The entry exceeds 180 Unicode code points.");
  }
}

validateMessage(message);

if (process.argv.includes("--preview")) {
  console.log(message);
} else {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", message, "utf8");
}
