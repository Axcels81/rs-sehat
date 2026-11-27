# 01: Pindah skema ke migrasi Supabase CLI dan siapkan pgTAP

**What to build:** Database rs-sehat bisa dibangun ulang dari nol di laptop (Supabase lokal di Docker) dan di project Supabase online dari sumber yang sama, yaitu migrasi Supabase CLI. Developer bisa menjalankan tes database dengan satu perintah. Ini persiapan: perilaku aplikasi tidak berubah, tetapi semua tiket berikutnya punya tempat untuk menguji aturannya. Lihat spec `tiket-sesi-praktik`, bagian Implementation Decisions ("Schema management") dan Testing Decisions.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [x] Supabase CLI terpasang sebagai dev dependency proyek, dan proyek punya konfigurasi Supabase lokal hasil `supabase init`.
- [x] Isi skema yang sekarang (profiles + role, tabel tiket lama, trigger nomor antrean, RLS) menjadi migrasi awal. `supabase start` dan `supabase db reset` menghasilkan database yang sama dengan yang dipakai aplikasi sekarang.
- [x] File SQL tunggal yang lama dihapus atau diganti penjelasan bahwa sumber kebenarannya sekarang adalah migrasi.
- [x] Ada minimal satu tes pgTAP yang lulus lewat `supabase test db`, yang menguji perilaku saat ini: Pasien A tidak bisa melihat Tiket milik Pasien B, sedangkan Admin bisa melihat keduanya.
- [x] Tes pgTAP bisa bertindak sebagai pengguna tertentu (Pasien, Admin, anonim). Cara melakukannya ditulis sekali dan dipakai ulang oleh tiket berikutnya.
- [ ] Workflow GitHub Actions menjalankan tes database dan `npm test` sebelum build. Kalau salah satunya gagal, deploy tidak jalan.
- [x] README menjelaskan prasyaratnya (Docker Desktop, Supabase CLI lewat npm), cara menjalankan Supabase lokal dan tes, cara menerapkan migrasi ke project online, dan cara membuat akun Admin.
- [ ] Aplikasi tetap berjalan seperti sebelumnya terhadap project Supabase online setelah migrasi diterapkan.

## Comments

- 2026-11-28: Migrasi awal, helper tes, dan tes RLS (4 tes) lulus lewat `supabase test db` di Supabase lokal setelah `supabase db reset`. Tersisa: workflow CI belum terbukti (proyek belum di-push ke GitHub) dan migrasi belum ditandai di project online (`migration repair`).
