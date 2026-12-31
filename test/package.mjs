import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
const cwd = mkdtempSync(join(tmpdir(), "pegon-test-"));
const run = (file, ...args) =>
	execFileSync(file, args, { cwd, stdio: "inherit" });
try {
	const archive = execFileSync(
		"npm",
		["pack", "--ignore-scripts", "--silent", "--pack-destination", cwd],
		{ encoding: "utf8" },
	).trim();
	run(
		"npm",
		"install",
		"--offline",
		"--no-audit",
		"--ignore-scripts",
		"--no-fund",
		`./${archive}`,
	);
	writeFileSync(
		join(cwd, "example.mts"),
		`
import {toLatin,toPegon,maknaGandul,type Options} from "@ptv-labs/pegon";
const options:Options={language:"jv"};
if(toLatin(toPegon("nyantri ngaji",options),options)!=="nyantri ngaji") throw Error("Conversion failed");
if(maknaGandul([{arabic:"نُوْرٌ",latin:"iku cahya"}])[0].arabic!=="نُوْرٌ") throw Error("Source changed");
`,
	);
	run(
		resolve("node_modules/.bin/tsc"),
		"--strict",
		"--module",
		"nodenext",
		"--target",
		"es2022",
		"example.mts",
	);
	run(process.execPath, "example.mjs");
} finally {
	rmSync(cwd, { recursive: true, force: true });
}
