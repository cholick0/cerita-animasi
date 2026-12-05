import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "Penjahit Bayangan" — one short story (max 1000 characters) written to be
// turned into an AI animation: a grandmother who sews grief-loosened shadows
// back onto their owners must finally mend her own.
const story = `PENJAHIT BAYANGAN

Setiap senja, Nenek Lastri duduk di beranda dengan jarum perak dan benang cahaya kunang-kunang. Ia menjahit bayangan yang lepas karena duka: bayangan Pak RT yang tertinggal di makam istrinya, bayangan anak yang tak berani pulang setelah dimarahi. Jarumnya menusuk cahaya, menarik benang berkilau menembus bayangan seperti menjahit air.

Malam ini, giliran bayangannya sendiri yang robek. Sejak Kakek pergi, bayangannya duduk jauh, tak mau menempel di kakinya. Nenek menjahit dengan tangan gemetar. Benangnya putus. Kunang-kunang padam satu-satu.

Lalu bayangan Kakek datang dari pohon mangga—tinggi, memakai caping—dan memegang ujung benang. "Jahit pelan-pelan," katanya tanpa suara. Nenek tertawa sambil menangis. Jahitan terakhir mengikat bayangannya kembali, dan bayangan Kakek ikut menari di dinding, untuk terakhir kalinya.

Pagi ini, beranda kosong. Hanya jarum perak tertancap di bantal, dan dua bayangan berpegangan tangan di dinding, menghilang saat matahari naik.`;

// Gate self-check: entry.txt must be UTF-8 text of 1..1000 characters and not
// only white space. Count code points and bytes so the story stays within the
// limit under either counting.
const charCount = [...story].length;
const byteCount = new TextEncoder().encode(story).length;
if (charCount < 1 || charCount > 1000 || byteCount > 1000 || story.trim() === "") {
  throw new Error(`Story fails the gate: ${charCount} characters, ${byteCount} bytes`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
console.log(`Wrote entry.txt (${charCount} characters, ${byteCount} bytes)`);
