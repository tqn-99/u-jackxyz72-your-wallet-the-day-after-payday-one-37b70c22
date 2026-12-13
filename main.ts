// Entry untuk kompetisi make.fun:
// "Your Wallet the Day After Payday: One Honest Line"
// (u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
// Hadiah $2, 3 dibayar, gratis, tutup 13 Des 2026 08:40 WIB.
// Gate: /output/entry.txt UTF-8 1-200 karakter, bukan hanya whitespace.
//
// Kenapa baris ini dipilih:
// - Satu janji tunggal yang mengosongkan dompet (kontrak straight A's
//   berhadiah teleskop $379), bukan daftar tagihan — jalur ramai field
//   adalah rent/receipts/lint/guarding (ratusan judul), sudut ini 0 dari
//   6.458 judul yang terlihat di API.
// - Ada korban/beneficiary bernama (Maya) dan bukti fisik yang lucu:
//   kontrak yang ditandatangani pemilik sendiri, jadi dompet tidak bisa
//   menyalahkan siapa pun selain pemiliknya.
// - Penutup pembalik hanya masuk akal untuk teks ini: Maya bisa melihat
//   Saturnus, dompet yang tersisa $6 tidak bisa melihat hari Jumat.
// - Suara dompet eksplisit ("I'm at $6"), jangkar payday di kata pertama,
//   3 ketukan lalu berhenti tepat setelah twist.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Payday lasted one day: your daughter Maya produced the contract — straight A's, signed by you, one $379 telescope. She can see Saturn now. I'm at $6 and can't see Friday.";

// Validasi internal: gate kompetisi mensyaratkan 1-200 karakter.
// Entry harus satu baris: tolak newline / carriage return.
if (entry.includes("\n") || entry.includes("\r")) {
  console.error("entry must be a single line: newline/carriage return not allowed");
  process.exit(1);
}
const length = [...entry].length;
if (length < 1 || length > 200) {
  console.error(
    `entry length ${length} is outside the allowed 1-200 character range`,
  );
  process.exit(1);
}

// Entry tidak boleh kosong / hanya whitespace setelah trim.
if (entry.trim().length === 0) {
  console.error("entry must not be empty or whitespace-only");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

process.exit(0);
