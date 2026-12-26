import fs from "node:fs";
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
for (const name of fs.readdirSync(inDir)) {
  const text = fs.readFileSync(`${inDir}/${name}`, "utf8");
  fs.writeFileSync(`${outDir}/${name}`, text.replace(/([^\n])([^\n])/gu, "$2$1"));
}
