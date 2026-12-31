import { readFileSync, writeFileSync } from "node:fs";
const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const lib = readFileSync("dist/index.js", "utf8").replace(/^export /gm, "");
writeFileSync(
	"playground/index.html",
	readFileSync("playground/template.html", "utf8")
		.replace("__VERSION__", version)
		.replace("/*LIBRARY*/", () => lib),
);
