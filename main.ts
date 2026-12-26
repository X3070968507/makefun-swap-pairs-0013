import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
for (const name of fs.readdirSync(input)) {
  const text = fs.readFileSync(input + "/" + name, "utf8");
  const lines = text.split("\n");
  const swapped = lines.map((line) => {
    const chars = [...line];
    for (let i = 0; i + 1 < chars.length; i += 2) {
      const temp = chars[i];
      chars[i] = chars[i + 1];
      chars[i + 1] = temp;
    }
    return chars.join("");
  });
  fs.writeFileSync(output + "/" + name, swapped.join("\n"));
}
