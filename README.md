# Pegon · PTV Labs

Rule-based Indonesian and Javanese transliteration for modern browsers and Node.js. ESM, TypeScript declarations, no runtime dependencies. MIT.

## Try the release candidate

Install the [npm prerelease](https://www.npmjs.com/package/@ptv-labs/pegon/v/0.1.0-rc.4) with the explicit `next` tag. The default `latest` tag currently points to a placeholder.

```sh
npm install @ptv-labs/pegon@next
```

To pin this release, use `npm install --save-exact @ptv-labs/pegon@0.1.0-rc.4`.

### Offline use

Open `playground/index.html` from the source ZIP. It bundles the converter and runs locally without a backend. Alternatively, install the downloaded archive in your project.

```sh
npm install ./ptv-labs-pegon-0.1.0-rc.4.tgz
```

```ts
import { toPegon, toLatin, maknaGandul, type Options } from '@ptv-labs/pegon'

const options: Options = { language: 'jv' }
const text = toPegon('nya ga', options) // ۑَا ڮَا
toLatin(text, options) // nya ga

const lines = maknaGandul([
  { arabic: 'اَلْعِلْمُ', latin: 'utawi ilmu' },
  { arabic: 'نُوْرٌ', latin: 'iku cahya' }
], options)
console.log(lines[0].pegon)
```

## API

- `toPegon(text, options?)` returns a string. The converter matches digraphs first, uses ئ for consecutive vowels and preserves Arabic fragments in the input.
- `toLatin(text, options?)` returns lowercase Latin readings for recognized Pegon. It accepts both ۑ and ڽ for ny, and ڮ, ڬ or گ for g. Supply only the Pegon part of mixed Arabic and Pegon text.
- `maknaGandul(entries, options?)` returns a new array of { arabic, latin, pegon } objects in the original order. Each Arabic fragment must be nonempty. Supply an empty Latin string to leave a fragment unglossed. Only the Latin gloss is converted. The API defaults to jv for glosses. The playground always passes the selected language.

| Option | Default | Effect |
| --- | --- | --- |
| arabicWords | true | Preserve listed Arabic loanwords in both directions. Set false for phonetic spelling. |
| language | id | id uses ض and ط for dh and th. jv uses ڎ and ڟ. |
| e | pepet | Plain e follows pepet or taling. Explicit ê and ə give pepet. é and è give taling. |
| vowelMarks | true | Set false for fewer marks. Distinguishing marks remain. |
| letters | {} | Override consonants, e.g. { g: 'ڬ', ny: 'ڽ' }. Use one Arabic letter per key and avoid collisions. |

Supported consonant keys are b c d f g h j k l m n p q r s t v w x y z ng ny kh sy gh dz sh dh th ts zh. Defaults include ۑ for ny and ڮ for g. Invalid language, e or consonant mappings throw RangeError. Invalid vowelMarks and malformed gloss entries throw TypeError.

## Reading limits

The [Pegon script tables](https://en.wikipedia.org/wiki/Pegon_script) are a secondary reference. These project conventions still need review by practitioners from different pesantren. Spelling varies. The converter cannot infer missing vowels, grammatical roles, unknown loanword spellings or translations. It reads آ as initial ê. Capitalization, v/p, x/ks and some vowel/glide distinctions can be lost. Keep your original text. Software tests establish consistency with the chosen rules only.

## Panduan Indonesia

Gunakan `npm install @ptv-labs/pegon@next` untuk memasang versi prarilis. Tanpa `@next`, npm saat ini mengambil paket sementara.

Pilih Indonesia atau Jawa. Ketik teks Latin, misalnya **nyantri lan ngaji**. Gunakan ê untuk pepet dan é untuk taling. Tekan ⇄ untuk memasukkan hasil ke kolom asal dan membalik arah. Tekan dua kali untuk kembali ke teks awal selama teks dan aturan belum diubah. Simpan salinan sebelum mengedit.

Untuk makna gandul, pilih Jawa jika memakai makna Jawa. Buka **Makna gandul**, isi satu potongan kitab per baris, lalu masukkan makna Latin dengan urutan yang sama. Tanda – mengosongkan makna satu baris. Periksa kembali bacaan Pegon gundul, istilah Arab, dan ejaan khas pesantren sebelum dipakai mengajar.

## Development

Use Node.js 24. Run `npm ci` and `npm run check` to lint, build, test and install the tarball in an isolated TypeScript project. Edit playground/template.html and rebuild to regenerate playground/index.html.

### Kata serapan Arab

Kamus mengenali kata utuh seperti ilmu (علم) dan masjid (مسجد), akhiran -ku, -mu, -nya, -né, -é serta bentuk berilmu. Kata di luar kamus mengikuti aturan fonetis. Bentuk tanpa harakat bisa bermakna ganda. Misalnya علم selalu dibaca ilmu jika kamus aktif. Beberapa ejaan seperti hadis dan hadits kembali ke satu bentuk Latin. Pilih **Aturan tulisan → Ejaan asli kata Arab** untuk mengubah pengaturan ini.

The named export `arabicGlossary` groups 150 entries by subject. Each pair contains space-separated Latin forms (preferred reading first) and one Arabic spelling. Recognition is spelling-based and may misread homonyms in ordinary speech. Disable arabicWords for phonetic input.

Buka **Kamus istilah pesantren** untuk mencari ejaan Latin atau Arab dan memilih bidang. Kamus menerima beberapa bentuk apostrof seperti fi’il dan fi'il. Pembacaan balik menggunakan bentuk Latin pertama. Daftar ini masih perlu ditinjau oleh pengajar kitab.
