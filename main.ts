// Dompet sehari setelah gajian: bukan kosong karena boros,
// melainkan karena sebuah janji lama akhirnya ditagih.
// Maya, putri si pemilik dompet, datang membawa kontrak.
// Isinya sederhana dan sulit dibantah: nilai straight A's.
// Di bawahnya ada tanda tangan orang tuanya sendiri.
// Imbalannya satu teleskop seharga $379, bukan mainan murah.
// Harga itu yang membuat saldo runtuh dalam satu hari.
// Namun pembelian itu bukan kekalahan sepenuhnya.
// Maya kini benar-benar bisa melihat Saturn dari halaman.
// Cincin planet itu jadi bukti kontraknya tidak sia-sia.
// Kontrasnya pahit: anaknya menatap jauh ke luar angkasa,
// sementara orang tuanya bahkan tidak bisa melihat Jumat.
// Sisa $6 adalah angka kecil yang terasa sangat konkret.
// Bukan nol, karena masih ada sisa untuk bertahan sebentar.
// Frasa "can't see Friday" mengubah kekurangan jadi lelucon.
// Satu baris ini memadatkan sebab, akibat, dan harga dirinya.
// Karena itu teks dipertahankan persis, tanpa hiasan tambahan.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Payday lasted one day: your daughter Maya produced the contract — straight A's, signed by you, one $379 telescope. She can see Saturn now. I'm at $6 and can't see Friday.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1-200`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
for (const required of ["Maya", "$379", "Saturn", "$6", "Friday"]) {
  if (!line.includes(required)) {
    throw new Error(`entry missing required detail: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars=${line.length}`);
