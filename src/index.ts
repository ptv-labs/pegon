export type Options = {
	arabicWords?: boolean;
	language?: "id" | "jv";
	vowelMarks?: boolean;
	e?: "pepet" | "taling";
	letters?: Record<string, string>;
};
const base: Record<string, string> = {
	b: "ب",
	c: "چ",
	d: "د",
	f: "ف",
	g: "ڮ",
	h: "ه",
	j: "ج",
	k: "ك",
	l: "ل",
	m: "م",
	n: "ن",
	p: "ڤ",
	q: "ق",
	r: "ر",
	s: "س",
	t: "ت",
	v: "ڤ",
	w: "و",
	x: "كس",
	y: "ي",
	z: "ز",
	ng: "ڠ",
	ny: "ۑ",
	kh: "خ",
	sy: "ش",
	gh: "غ",
	dz: "ذ",
	sh: "ص",
	dh: "ض",
	th: "ط",
	ts: "ث",
	zh: "ظ",
};
function mapping(o: Options) {
	if (o.language !== undefined && !["id", "jv"].includes(o.language))
		throw new RangeError("Expected id or jv");
	if (o.e !== undefined && !["pepet", "taling"].includes(o.e))
		throw new RangeError("Expected pepet or taling");
	if (o.vowelMarks !== undefined && typeof o.vowelMarks !== "boolean")
		throw new TypeError("Expected boolean vowelMarks");
	if (o.arabicWords !== undefined && typeof o.arabicWords !== "boolean")
		throw new TypeError("Expected boolean arabicWords");
	if (
		o.letters !== undefined &&
		(typeof o.letters !== "object" ||
			o.letters === null ||
			Array.isArray(o.letters))
	)
		throw new TypeError("Expected consonant overrides as an object");
	const table = new Map(Object.entries(base));
	if (o.language === "jv") {
		table.set("dh", "ڎ");
		table.set("th", "ڟ");
	}
	for (const [key, val] of Object.entries(o.letters ?? {})) {
		if (
			!table.has(key) ||
			!/^\p{Script=Arabic}$/u.test(val) ||
			!/\p{L}/u.test(val) ||
			typeof val !== "string" ||
			val.length !== 1 ||
			"اأإآئ".includes(val) ||
			val === "ـ"
		)
			throw new RangeError("Expected a known consonant and one Arabic letter");
		table.set(key, val);
	}
	return table;
}
const marked: Record<string, string> = {
	a: "َا",
	i: "ِيْ",
	u: "ُوْ",
	é: "َيْ",
	o: "َوْ",
	ê: "ۤ",
};
const minimal: Record<string, string> = {
	a: "ا",
	i: "ي",
	u: "و",
	é: "َي",
	o: "َو",
	ê: "ۤ",
};
const initial: Record<string, string> = {
	a: "اَ",
	i: "اِ",
	u: "اُوْ",
	é: "اَيْ",
	o: "اَوْ",
	ê: "اۤ",
};
const bareInitial: Record<string, string> = {
	a: "أ",
	i: "إ",
	u: "او",
	é: "اَي",
	o: "اَو",
	ê: "اۤ",
};

// The first spelling of each entry is the canonical Latin reading.
const loans = new Map<string, string>();
const readings = new Map<string, string>();
function unmark(word: string) {
	return word.replace(/[\u064b-\u0652\u0670]/gu, "");
}
export const arabicGlossary = {
	Umum: [
		["ilmu", "عِلْمُ"],
		["masjid", "مَسْجِد"],
		["kitab", "كِتَاب"],
		["amal", "عَمَل"],
		["akal", "عَقْل"],
		["adab", "أَدَب"],
		["akhlak", "أَخْلَاق"],
		["iman", "إِيمَان"],
		["islam", "إِسْلَام"],
		["ihsan", "إِحْسَان"],
		["ibadah", "عِبَادَة"],
		["niat", "نِيَّة"],
		["doa", "دُعَاء"],
		["shalat salat sholat", "صَلَاة"],
		["shalawat selawat sholawat", "صَلَوَات"],
		["zakat", "زَكَاة"],
		["haji", "حَجّ"],
		["umrah", "عُمْرَة"],
		["wudhu wudu", "وُضُوء"],
		["fiqih fikih fiqh", "فِقْه"],
		["hadits hadis", "حَدِيث"],
		["tafsir", "تَفْسِير"],
		["tauhid", "تَوْحِيد"],
		["tasawuf", "تَصَوُّف"],
		["syariat", "شَرِيعَة"],
		["hakikat", "حَقِيقَة"],
		["dzikir zikir", "ذِكْر"],
		["maulid", "مَوْلِد"],
		["nabi", "نَبِيّ"],
		["rasul", "رَسُول"],
		["ulama", "عُلَمَاء"],
		["ustadz ustaz", "أُسْتَاذ"],
		["sanad", "سَنَد"],
		["majelis majlis", "مَجْلِس"],
		["madrasah", "مَدْرَسَة"],
		["hikmah", "حِكْمَة"],
		["rahmat", "رَحْمَة"],
		["nikmat", "نِعْمَة"],
		["sabar", "صَبْر"],
		["syukur", "شُكْر"],
		["ikhlas", "إِخْلَاص"],
		["halal", "حَلَال"],
		["haram", "حَرَام"],
		["wajib", "وَاجِب"],
		["sunnah sunah", "سُنَّة"],
		["allah", "اللّٰه"],
		["muhammad", "مُحَمَّد"],
		["dunia", "دُنْيَا"],
		["akhirat", "آخِرَة"],
		["ayat", "آيَة"],
	],
	Nahwu: [
		["nahwu nahu", "نَحْو"],
		["isim", "اِسْم"],
		["fi'il fiil", "فِعْل"],
		["huruf harf", "حَرْف"],
		["i'rab irab", "إِعْرَاب"],
		["rafa' rafa", "رَفْع"],
		["nashab", "نَصْب"],
		["jarr jer", "جَرّ"],
		["jazm jazem", "جَزْم"],
		["mubtada mubtada'", "مُبْتَدَأ"],
		["khabar khobar", "خَبَر"],
		["fa'il", "فَاعِل"],
		["maf'ul maful", "مَفْعُول"],
		["na'at naat", "نَعْت"],
		["idhafah idhafat", "إِضَافَة"],
		["mudhaf", "مُضَاف"],
		["dhamir dhomir", "ضَمِير"],
		["nakirah", "نَكِرَة"],
		["mufrad", "مُفْرَد"],
		["tamyiz", "تَمْيِيز"],
	],
	Sharaf: [
		["sharaf shorof sharof", "صَرْف"],
		["tashrif tasrif", "تَصْرِيف"],
		["wazan", "وَزْن"],
		["mauzun", "مَوْزُون"],
		["mashdar masdar", "مَصْدَر"],
		["madhi madli", "مَاضِي"],
		["mudhari' mudhari mudhori'", "مُضَارِع"],
		["amr amar", "أَمْر"],
		["nahi nahy", "نَهْي"],
		["mujarrad mujarrod", "مُجَرَّد"],
		["mazid", "مَزِيد"],
		["tsulatsi sulasi", "ثُلَاثِي"],
		["ruba'i rubai", "رُبَاعِي"],
		["lazim", "لَازِم"],
		["muta'addi mutaaddi", "مُتَعَدِّي"],
		["ma'lum maklum", "مَعْلُوم"],
		["majhul", "مَجْهُول"],
		["i'lal ilal", "إِعْلَال"],
		["idgham idgam", "إِدْغَام"],
		["tadh'if tadhif", "تَضْعِيف"],
	],
	Fiqih: [
		["thaharah taharah", "طَهَارَة"],
		["tayammum tayamum", "تَيَمُّم"],
		["najis", "نَجِس"],
		["hadats hadas", "حَدَث"],
		["rukun", "رُكْن"],
		["syarat", "شَرْط"],
		["fardhu fardu", "فَرْض"],
		["makruh", "مَكْرُوه"],
		["mubah", "مُبَاح"],
		["sujud", "سُجُود"],
		["ruku' rukuk", "رُكُوع"],
		["i'tidal iktidal", "اِعْتِدَال"],
		["tasyahud tasyahhud", "تَشَهُّد"],
		["takbir", "تَكْبِير"],
		["kiblat qiblat", "قِبْلَة"],
		["muamalah mu'amalah", "مُعَامَلَة"],
		["akad", "عَقْد"],
		["wakaf waqf", "وَقْف"],
		["waris", "وَارِث"],
		["nikah", "نِكَاح"],
	],
	Tauhid: [
		["aqidah akidah", "عَقِيدَة"],
		["sifat", "صِفَة"],
		["wujud", "وُجُود"],
		["qidam", "قِدَم"],
		["baqa' baqa", "بَقَاء"],
		["wahdaniyah wahdaniyyah", "وَحْدَانِيَّة"],
		["qudrat kudrat", "قُدْرَة"],
		["iradat", "إِرَادَة"],
		["hayat", "حَيَاة"],
		["kalam", "كَلَام"],
		["mustahil", "مُسْتَحِيل"],
		["jaiz ja'iz", "جَائِز"],
		["malaikat", "مَلَائِكَة"],
		["risalah", "رِسَالَة"],
		["mukjizat mu'jizat", "مُعْجِزَة"],
		["takdir taqdir", "تَقْدِير"],
		["kiamat", "قِيَامَة"],
		["syafaat syafa'at", "شَفَاعَة"],
		["syirik", "شِرْك"],
		["kufur kufr", "كُفْر"],
	],
	Tasawuf: [
		["taubat tobat", "تَوْبَة"],
		["zuhud", "زُهْد"],
		["wara' wara", "وَرَع"],
		["tawakal tawakkal", "تَوَكُّل"],
		["ridha rida ridlo", "رِضَا"],
		["mahabbah mahabah", "مَحَبَّة"],
		["ma'rifat makrifat", "مَعْرِفَة"],
		["muraqabah murokobah", "مُرَاقَبَة"],
		["muhasabah", "مُحَاسَبَة"],
		["mujahadah", "مُجَاهَدَة"],
		["riyadhah riyadhoh", "رِيَاضَة"],
		["suluk", "سُلُوك"],
		["tarekat thariqah", "طَرِيقَة"],
		["mursyid", "مُرْشِد"],
		["wirid wird", "وِرْد"],
		["istiqamah istiqomah", "اِسْتِقَامَة"],
		["tawadhu' tawadhu tawaduk", "تَوَاضُع"],
		["qana'ah qanaah", "قَنَاعَة"],
		["khauf", "خَوْف"],
		["tazkiyah", "تَزْكِيَة"],
	],
} as const;
for (const [names, arabic] of Object.values(arabicGlossary).flat()) {
	const variants = names.split(" ");
	for (const name of variants) loans.set(name, arabic);
	readings.set(unmark(arabic), variants[0]);
}
const suffixes = ["nya", "ku", "mu", "né", "é"];
function loanWord(key: string, o: Options, full: boolean) {
	const direct = loans.get(key);
	const render = (value: string) => (full ? value : unmark(value));
	if (direct) return render(direct);
	const phonetic = { ...o, arabicWords: false };
	if (key === "berilmu") return toPegon("ber", phonetic) + render("عِلْمُ");
	for (const end of suffixes) {
		if (!key.endsWith(end)) continue;
		const root = loans.get(key.slice(0, -end.length));
		if (root) return render(root) + toPegon(end, phonetic);
	}
}

export function toPegon(text: string, o: Options = {}): string {
	const table = mapping(o),
		full = o.vowelMarks !== false;
	const vowels = full ? marked : minimal;
	// Only consume apostrophes inside recognized terms. Preserve ordinary quotes.
	if (o.arabicWords !== false && /['‘’ʼ]/u.test(text)) {
		text = text.replace(/[a-zéèêə'‘’ʼ]+/giu, (term) => {
			if (!/['‘’ʼ]/u.test(term)) return term;
			const key = term.toLowerCase().replace(/[‘’ʼ]/gu, "'");
			// Keep paired quotation marks outside the dictionary lookup.
			if (key.startsWith("'") && key.endsWith("'") && key.length > 2) {
				const inner = loanWord(key.slice(1, -1), o, full);
				if (inner) return `${term[0]}${inner}${term.slice(-1)}`;
			}
			return loanWord(key, o, full) ?? term;
		});
	}
	return text.replace(/(?:e(?:\u0300|\u0301|\u0302)|[a-zéèêə])+/giu, (word) => {
		if (o.arabicWords !== false) {
			const loan = loanWord(word.normalize("NFC").toLowerCase(), o, full);
			if (loan) return loan;
		}
		const s = word
			.normalize("NFC")
			.toLowerCase()
			.replace(/[əê]/gu, "ê")
			.replace(/è/g, "é")
			.replace(/e/g, o.e === "taling" ? "é" : "ê");
		let result = "";
		for (let i = 0; i < s.length; ) {
			const ch = s[i];
			if (vowels[ch]) {
				if (i === 0) result += (full ? initial : bareInitial)[ch];
				else result += `ئ${vowels[ch]}`;
				i++;
				continue;
			}
			if (!table.has(ch)) {
				result += ch;
				i++;
				continue;
			}
			const pair = s.slice(i, i + 2);
			const key = table.has(pair) ? pair : ch;
			result += table.get(key) ?? ch;
			i += key.length;
			if (vowels[s[i]]) {
				result += vowels[s[i]];
				i++;
			} else if (full) result += "ْ";
		}
		return result;
	});
}

const endings: [string, string][] = [
	["َيْ", "é"],
	["َوْ", "o"],
	["ِيْ", "i"],
	["ُوْ", "u"],
	["َا", "a"],
	["َي", "é"],
	["َو", "o"],
	["ِي", "i"],
	["ُو", "u"],
	["ۤ", "ê"],
	["ٓ", "ê"],
	["َ", "a"],
	["ِ", "i"],
	["ُ", "u"],
	["ْ", ""],
	["ا", "a"],
	["ي", "i"],
	["و", "u"],
];
export function toLatin(text: string, o: Options = {}): string {
	const table = mapping(o);
	const reverse = new Map<string, string>([
		["ڬ", "g"],
		["گ", "g"],
		["ۑ", "ny"],
		["ڽ", "ny"],
		["ڮ", "g"],
		["پ", "p"],
		["ک", "k"],
		["ح", "h"],
		["ع", "‘"],
		["ء", "’"],
		["ض", "dh"],
		["ط", "th"],
		["ڎ", "dh"],
		["ڟ", "th"],
	]);
	for (const [key, val] of [...table].reverse()) reverse.set(val, key);
	for (const [key, val] of Object.entries(o.letters ?? {}))
		reverse.set(val, key);
	// NFC places most vowel marks before shadda. Read gemination first.
	const phonetic = { ...o, arabicWords: false };
	const tails =
		o.arabicWords === false
			? []
			: suffixes.map((ending) => ({
					ending,
					tail: unmark(toPegon(ending, phonetic)),
				}));
	const prefixed =
		o.arabicWords === false ? "" : `${unmark(toPegon("ber", phonetic))}علم`;
	const normalized = text
		.replace(/ـ/g, "")
		.normalize("NFC")
		.replace(/([َُِ])ّ/gu, "ّ$1");
	return normalized.replace(
		/(?:(?!\p{N})[\p{Script=Arabic}\u064b-\u065f\u0670])+/gu,
		(word) => {
			if (o.arabicWords !== false) {
				const bare = unmark(word);
				const direct = readings.get(bare);
				if (direct) return direct;
				if (bare === prefixed) return "berilmu";
				for (const { ending, tail } of tails) {
					if (!bare.endsWith(tail)) continue;
					const root = readings.get(bare.slice(0, -tail.length));
					if (root) return root + ending;
				}
			}
			word = word.replace(/آ/g, "اۤ");
			let result = "";
			for (let i = 0; i < word.length; ) {
				const ch = word[i++];
				if (ch === "أ" || ch === "إ") {
					result += ch === "أ" ? "a" : "i";
					continue;
				}
				const carrier = ch === "ا" || ch === "ئ";
				if (!carrier && !reverse.has(ch)) {
					result += ch;
					continue;
				}
				const consonant = carrier ? "" : (reverse.get(ch) ?? "");
				result += consonant;
				if (word[i] === "ّ") {
					result += consonant;
					i++;
				}
				let found = false;
				for (const [pattern, vowel] of endings) {
					if (!word.startsWith(pattern, i)) continue;
					// A following marked ya or wau starts its own syllable.
					if (
						/[يو]$/u.test(pattern) &&
						/[َُِۤ]/u.test(word[i + pattern.length] ?? "")
					)
						continue;
					result += vowel;
					i += pattern.length;
					found = true;
					break;
				}
				if (!found && carrier) result += "a";
			}
			return result;
		},
	);
}

/** Preserve the source verbatim. Only caller-supplied glosses are transliterated. */
export function maknaGandul(
	entries: readonly { arabic: string; latin: string }[],
	options: Options = {},
) {
	return entries.map(({ arabic, latin }) => {
		if (
			typeof arabic !== "string" ||
			!arabic.trim() ||
			typeof latin !== "string"
		)
			throw new TypeError("Expected nonempty source and a Latin gloss");
		return {
			arabic,
			latin,
			pegon: toPegon(latin, { language: "jv", ...options }),
		};
	});
}
