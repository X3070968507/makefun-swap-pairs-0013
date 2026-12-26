import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
for (const name of fs.readdirSync(input)) {
  const text = fs.readFileSync(input + "/" + name, "utf8");
  const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
  fs.writeFileSync(output + "/" + name, swapped);
}
