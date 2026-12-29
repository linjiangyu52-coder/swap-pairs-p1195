// Every adjacent pair of code points on a line trades places:
// the u flag keeps characters past U+FFFF whole, [^\n] stops a
// pair crossing a line break, and an odd last character stays.
const fs = require("node:fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + name.slice(0, -2) + "out",
  swapped.replace(/\n?$/, "\n"));
