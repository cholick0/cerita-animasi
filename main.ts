import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `PENJAHIT BAYANGAN

Setiap senja, Nenek Lastri duduk di beranda dengan jarum perak dan benang dari cahaya kunang-kunang. Ia menjahit bayangan orang-orang yang lepas karena duka: bayangan Pak RT yang tertinggal di makam istrinya, bayangan anak kecil yang tak berani pulang setelah dimarahi.

Malam ini, giliran bayangannya sendiri yang robek. Sejak Kakek pergi, bayangannya duduk jauh, tak mau menempel di kakinya. Nenek menjahit dengan tangan gemetar. Benangnya putus. Kunang-kunang padam satu-satu.

Lalu bayangan Kakek datang dari pohon mangga—tinggi, memakai caping—dan memegang ujung benang. "Jahit pelan-pelan," katanya tanpa suara. Nenek tertawa sambil menangis. Jahitan terakhir mengikat bayangannya kembali, dan bayangan Kakek ikut menari di dinding, untuk terakhir kalinya.

Pagi ini, beranda kosong. Hanya jarum perak tertancap di bantal, dan dua bayangan berpegangan tangan di dinding, menghilang pelan saat matahari naik.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
console.log(`Wrote entry.txt (${[...story].length} characters)`);
