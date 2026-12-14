# PT Pasifik Mitra Solusi Website (v5)

Website Node/Express siap hosting. Tidak ada nomor WhatsApp tertulis di halaman. Nomor disimpan di server (`WA_NUMBER`) dan hanya muncul sebagai tombol di ujung chat.
Semua inquiry (form dan chat) masuk ke **marketing@pmsmarine.co.id**.

## Jalankan di laptop
```bash
npm install
npm start
```
Buka http://localhost:3000

## Pasang di Hostinger (Node.js)
1. Upload isi folder ini (tanpa node_modules). Start command: `npm start`.
2. Jalankan "NPM install" di panel.
3. Isi Environment variables (lihat `.env.example`):
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` : akun email marketing@pmsmarine.co.id (wajib, supaya inquiry masuk ke inbox)
   - `ANTHROPIC_API_KEY` : kunci dari console.anthropic.com (agar chat dijawab AI; tanpa ini chat tetap jalan sebagai asisten terpandu)
   - `WA_NUMBER` : nomor WhatsApp PMS untuk tombol di chat, format 6281266679011 (sudah terisi bawaan)
   - `FONNTE_TOKEN` + `NOTIFY_WA` : opsional, notifikasi WA internal ke tim (tidak tampil di website)
4. Restart aplikasi. Cek log: harus tertulis `assistant: on | email: marketing@pmsmarine.co.id`.

## Cadangan lead
Setiap inquiry juga disimpan di `data/leads.jsonl` di server, jadi tidak hilang walau email bermasalah.

## Ganti foto
Timpa file di `public/assets/img/` dengan foto kerja nyata PMS (nama file sama).

## Struktur
- server.js : server, asisten AI, pengiriman email (jangan diubah)
- public/index.html : seluruh halaman
- public/assets/ : foto, logo, company profile (PDF 1,6 MB, nama file PMS-Company-Profile-2026.pdf)

## Baru di v5
- Chat: tombol minimize (–) dan tutup (×), tap area gelap di HP untuk menutup, tombol WhatsApp + Email di ujung chat dengan pesan terisi otomatis.
- Form singkat: 4 kolom wajib, kolom lain dilipat, centang "Urgent" (subjek email diberi [URGENT]).
- Font dihosting sendiri (tanpa Google Fonts), meta share (WhatsApp/LinkedIn), robots.txt dan sitemap.xml.
- Angka diubah menjadi 50+ kapal.
