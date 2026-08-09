# Have a good day, Adri! 🌊⛵

Web kejutan buat Adri sebelum berangkat ke Banda Neira. Single-page: tombol Play → quiz ingatan → surat.

## Isi folder (semua flat, TIDAK ada subfolder)
```
index.html      -> struktur halaman
style.css       -> semua tampilan
script.js       -> logic quiz, confetti, kontrol musik
backsound.mp3   -> backsound (detik 23–60 dari lagu aslinya)
README.md       -> ini
```

## PENTING kalau repo kamu udah pernah upload sebelumnya
Kalau di repo kamu masih ada file lama seperti:
- `Taylor Swift - Paper Rings (Official Audio).mp3` (lagu penuh yang belum dipotong)
- atau folder `assets/`

**Hapus dulu file/folder itu** sebelum upload yang baru, biar nggak nyampah & nggak bikin bingung. Caranya: klik file itu di GitHub → klik ikon tempat sampah (delete file) di kanan atas → commit.

## Cara upload (ulang) ke GitHub — semua file taruh di ROOT repo, jangan di folder apapun

1. Di halaman repo GitHub kamu, klik **Add file** → **Upload files**.
2. Drag & drop KELIMA file ini sekaligus: `index.html`, `style.css`, `script.js`, `backsound.mp3`, `README.md`. Pastikan tidak ada folder — semua sejajar di root.
3. Scroll ke bawah, isi commit message (misal "fix audio path"), klik **Commit changes**.
4. GitHub Pages akan otomatis re-deploy dalam 1-2 menit. Buka lagi link `https://namamu.github.io/nama-repo/` (kalau perlu, hard refresh / buka di tab incognito supaya nggak kena cache lama).

## Cara publish dari awal (kalau repo baru)
1. Buka repo GitHub kamu → **Add file** → **Upload files** → drag & drop kelima file di atas (flat, tanpa folder).
2. Commit changes.
3. Buka tab **Settings** → **Pages** (sidebar kiri).
4. Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** → **Save**.
5. Tunggu 1-2 menit, link live-nya muncul di kotak hijau atas halaman itu.

## Kalau mau edit sebelum kirim
- **Ganti pertanyaan quiz / feedback**: buka `script.js`, edit array `QUIZ` di paling atas.
- **Ganti warna tema**: buka `style.css`, edit variabel di paling atas (`:root { --sky: ...; --coral: ...; }` dst).
- **Ganti potongan lagu**: replace `backsound.mp3` dengan file lain (nama file harus tetap `backsound.mp3`, atau update path di `index.html` bagian `<audio src="...">`).
- **Ganti teks surat di Page 2**: buka `index.html`, cari bagian `<div class="letter">`.

## Catatan teknis
- Browser modern blokir audio autoplay tanpa interaksi user — makanya ada tombol Play di awal + tombol nudge cadangan kalau attempt pertama diblokir. Ini normal.
- File mp3 sudah dipotong ~37 detik (23s–60s) dan di-loop otomatis.
- Musik tetap jalan waktu pindah dari halaman quiz ke halaman surat, karena keduanya satu halaman HTML yang sama (bukan reload).
