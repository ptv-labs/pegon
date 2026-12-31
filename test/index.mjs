import { test } from "node:test";
import assert from "node:assert/strict";
import { toPegon as p, toLatin as l } from "../dist/index.js";
test("Indonesian", () => {
	assert.equal(p("Aku ngaji"), "اَكُوْ ڠَاجِيْ");
	assert.equal(l("ڽَاڤُوْ"), "nyapu");
});
test("Javanese", () => {
	const o = { language: "jv" };
	assert.equal(p("dhéwé", o), "ڎَيْوَيْ");
	assert.equal(l(p("thukul dhéwé", o), o), "thukul dhéwé");
});
test("Unicode", () => {
	assert.equal(p("e\u0301"), p("é"));
	assert.equal(
		l(p("ayo sinau, 42! 🌙\ntembung")),
		"ayo sinau, 42! 🌙\ntêmbung",
	);
});
test("e", () => assert.equal(l(p("e ê è", { e: "taling" })), "é ê é"));
test("minimal", () => assert.equal(p("buku", { vowelMarks: false }), "بوكو"));
test("variants", () => {
	assert.equal(p("g", { letters: { g: "ڬ" } }), "ڬْ");
	assert.equal(l("ڬْ ۑْ"), "g ny");
	assert.throws(() => p("a", { letters: { foo: "ب" } }), RangeError);
});
test("three dots below", () => {
	for (const language of ["id", "jv"]) {
		const o = { language };
		assert.equal(p("nya ga", o), "ۑَا ڮَا");
		assert.equal(l("ۑَا ڮَا", o), "nya ga");
	}
});
import { maknaGandul } from "../dist/index.js";
test("manual glosses preserve Arabic code points and order", () => {
	const entries = [
		{ arabic: "اَلْعِلْمُ", latin: "utawi ilmu" },
		{ arabic: "نُوْرٌ", latin: "iku cahya" },
	];
	const glosses = maknaGandul(entries);
	assert.deepEqual(
		glosses.map(({ arabic, latin }) => ({ arabic, latin })),
		entries,
	);
	assert.equal(glosses[0].pegon, "اُوْتَاوِيْ عِلْمُ");
	assert.equal(maknaGandul([{ arabic: "أ", latin: "dhéwé" }])[0].pegon, "ڎَيْوَيْ");
	assert.throws(() => maknaGandul([{ arabic: " ", latin: "a" }]), TypeError);
});
test("Arabic segments stay verbatim in Latin input", () =>
	assert.equal(p("ا\u0654 🌙 ny"), "ا\u0654 🌙 ۑْ"));
test("gemination in both mark orders", () => {
	for (const t of ["بَّا", "بَّا"]) assert.equal(l(t), "bba");
});
test("invalid options", () => {
	for (const o of [
		{ language: "en" },
		{ e: "other" },
		{ letters: { g: "ئ" } },
		{ vowelMarks: 1 },
	])
		assert.throws(() => p("g", o));
});
test("fully marked syllable matrix", () => {
	const keys =
		"ny g ng c p dh th b d f h j k l m n q r s t w y z kh sy gh dz sh ts zh".split(
			" ",
		);
	for (const language of ["id", "jv"])
		for (const key of keys)
			for (const vowel of ["", "a", "i", "u", "ê", "é", "o"]) {
				const word = key + vowel;
				assert.equal(l(p(word, { language }), { language }), word);
			}
});
test("pesantren terms", () => {
	for (const word of [
		"utawi",
		"iku",
		"sapa",
		"kang",
		"ing",
		"apa",
		"kalawan",
		"têgêsé",
		"nyantri",
		"ngaji",
		"santri",
		"kiai",
		"pêsantrén",
		"dhéwé",
		"thukul",
		"cahya",
	])
		assert.equal(l(p(word, { language: "jv" }), { language: "jv" }), word);
});
test("minimal markings retain distinguishing vowels", () => {
	assert.equal(
		p("ka ki ku kê ké ko", { vowelMarks: false }),
		"كا كي كو كۤ كَي كَو",
	);
	assert.equal(l("كا كي كو كۤ كَي كَو"), "ka ki ku kê ké ko");
});
test("empty and multiline glosses", () => {
	assert.deepEqual(maknaGandul([]), []);
	assert.equal(maknaGandul([{ arabic: "نور", latin: "" }])[0].pegon, "");
	assert.equal(
		maknaGandul([{ arabic: "نور", latin: "dhéwé" }], { language: "id" })[0]
			.pegon,
		"ضَيْوَيْ",
	);
});
test("Arabic spellings in both languages", () => {
	for (const language of ["id", "jv"]) {
		assert.equal(p("Ilmu, MASJID!", { language }), "عِلْمُ, مَسْجِد!");
		assert.equal(
			p("ilmu masjid kitab amal", { language, vowelMarks: false }),
			"علم مسجد كتاب عمل",
		);
		assert.equal(l("عِلْمٌ مَسْجِدٌ"), "ilmu masjid");
		assert.equal(l("علم مسجد"), "ilmu masjid");
	}
});
test("loanword fallback and opt-out", () => {
	const opts = { arabicWords: false };
	assert.equal(p("ilmu masjid", opts), "اِلْمُوْ مَاسْجِيْدْ");
	assert.equal(p("filmuwan"), p("filmuwan", opts));
	assert.equal(l(p("hadis salat selawat")), "hadits shalat shalawat");
	assert.equal(p("علم مسجد"), "علم مسجد");
});
test("affixes and madda", () => {
	for (const vowelMarks of [true, false])
		for (const word of [
			"ilmunya",
			"berilmu",
			"masjidku",
			"kitabmu",
			"ilmuné",
			"masjidé",
			"ayat",
			"akhirat",
		]) {
			assert.equal(l(p(word, { vowelMarks })), word);
		}
	assert.equal(p("ilmunya masjidku", { vowelMarks: false }), "علمۑا مسجدكو");
});
import { arabicGlossary } from "../dist/index.js";
test("glossary aliases and canonical readings", () => {
	const keys = new Set();
	for (const entries of Object.values(arabicGlossary)) {
		for (const [names, arabic] of entries) {
			const [canonical] = names.split(" ");
			for (const name of names.split(" ")) {
				assert.ok(!keys.has(name), name);
				keys.add(name);
				assert.equal(p(name), arabic, name);
			}
			assert.equal(l(arabic), canonical);
			assert.equal(l(p(canonical, { vowelMarks: false })), canonical);
		}
	}
});
test("apostrophes in terms and quotes", () => {
	assert.equal(p("fi’il i‘rab rafa’", { vowelMarks: false }), "فعل إعراب رفع");
	assert.equal(p("'kitab'"), "'كِتَاب'");
});
test("quoted grammar terms retain both delimiters", () => {
	assert.equal(
		p("‘fi’il’ 'i'rab' 'rafa'", { vowelMarks: false }),
		"‘فعل’ 'إعراب' 'رفع'",
	);
});
test("Arabic digits separate glossary entries", () => {
	assert.equal(l("١علم٢مسجد۳"), "١ilmu٢masjid۳");
});
test("reject malformed letter tables", () => {
	for (const letters of [null, [], false])
		assert.throws(() => p("aku", { letters }), TypeError);
});
test("all glossary entries with suffixes", () => {
	for (const entries of Object.values(arabicGlossary))
		for (const [names] of entries)
			for (const suffix of ["ku", "mu", "nya", "né", "é"])
				for (const vowelMarks of [false, true]) {
					const word = names.split(" ")[0] + suffix;
					assert.equal(l(p(word, { vowelMarks })), word);
				}
});
