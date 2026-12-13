# Your Wallet the Day After Payday: One Honest Line

[![make.fun · u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/tqn-99/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/tqn-99/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

Kompetisi: https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22 — hadiah $2, 3 dibayar, deadline 13 Des 2026 08:40 WIB.

## Entry

> Payday lasted one day: your daughter Maya produced the contract — straight A's, signed by you, one $379 telescope. She can see Saturn now. I'm at $6 and can't see Friday.

Satu janji tunggal yang mengosongkan dompet, bukan daftar tagihan: kontrak straight A's yang ditandatangani pemilik sendiri, ditagih Maya begitu gajian tiba. Penutupnya membalik teleskopnya ke dompet — Maya bisa melihat Saturnus, dompet yang tersisa $6 tidak bisa melihat hari Jumat.

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang 1–200 karakter dan exit 1 dengan pesan stderr bila gagal.
