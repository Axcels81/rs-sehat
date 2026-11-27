# 02: Dokter dan Jadwal Praktik dibaca dari database

**What to build:** Pengunjung membuka halaman Jadwal Dokter dan melihat Dokter serta Jadwal Praktik yang tersimpan di database, bukan di kode. Database kini mengenal Poli (data tetap), Dokter (dengan Kode Dokter unik), dan Jadwal Praktik (hari, jam mulai, jam selesai, Kuota). Data awalnya berisi tujuh Dokter yang sekarang. Filter Poli, hari, dan nama tetap berfungsi.

**Blocked by:** 01: Pindah skema ke migrasi Supabase CLI dan siapkan pgTAP

**Status:** ready-for-agent

- [ ] Poli disimpan sebagai daftar tetap (enam Poli yang ada) dari data awal, tanpa UI pengelolaan.
- [ ] Dokter punya nama, Poli, Kode Dokter (unik, huruf besar singkat), dan penanda aktif. Data awal: tujuh Dokter yang sekarang dengan Kode Dokter A–G.
- [ ] Jadwal Praktik punya Dokter, hari, jam mulai, jam selesai (WITA), Kuota, dan penanda aktif. Data awal: jadwal yang sekarang dengan Kuota 20.
- [ ] Pengguna anonim dan Pasien hanya bisa membaca Dokter dan Jadwal Praktik yang aktif, dan tidak bisa mengubahnya (dibuktikan lewat pgTAP).
- [ ] Halaman Jadwal Dokter memuat data dari database, dengan tampilan dan filter (Poli, hari, nama, tersimpan di URL) yang sama seperti sekarang, serta menampilkan keadaan memuat dan galat.
- [ ] Dokter atau Jadwal Praktik yang ditandai nonaktif lewat SQL tidak tampil di halaman publik.
- [ ] Logika filter yang ada tetap tertutup tes `node --test` setelah sumber datanya berubah.
