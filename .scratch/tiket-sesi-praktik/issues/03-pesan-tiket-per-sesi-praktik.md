# 03: Pesan Tiket per Sesi Praktik

**What to build:** Pasien memesan Tiket dengan memilih Poli, lalu Dokter, lalu tanggal, lalu salah satu Sesi Praktik Dokter itu di tanggal tersebut. Pasien menerima Nomor Antrean berformat `<Kode Dokter>-<NNN>` (mis. A-001) yang urut per Sesi Praktik. Semua aturan pemesanan dijaga oleh fungsi database. Tiket Saya dan daftar Tiket di Panel Admin memakai model baru ini. Lihat spec bagian "pesan tiket" dan model data Tiket.

**Blocked by:** 02: Dokter dan Jadwal Praktik dibaca dari database

**Status:** ready-for-agent

- [ ] Tiket menggantikan tabel pemesanan lama (data lama dummy dihapus; profiles dipertahankan). Tiket menyimpan Pasien, Jadwal Praktik, tanggal, salinan jam mulai dan jam selesai saat dipesan, Nomor Antrean, Status Tiket (menunggu, hadir, batal, tidak_hadir), dan Pembatal (kosong untuk saat ini).
- [ ] Klien tidak bisa menulis tabel Tiket langsung. Pemesanan hanya lewat fungsi "pesan tiket" (Jadwal Praktik, tanggal).
- [ ] Nomor Antrean = nomor terbesar dalam Sesi Praktik itu + 1. Dokter berbeda, atau sesi berbeda di hari yang sama, punya hitungan sendiri. Pemesanan bersamaan tidak menghasilkan nomor ganda.
- [ ] Pemesanan ditolak dengan kode galat yang stabil bila: hari tanggal tidak cocok dengan Jadwal Praktik; Sesi Praktik sudah dimulai atau tanggal sudah lewat (WITA); Dokter atau Jadwal Praktik nonaktif; tanggal lebih dari 30 hari ke depan; Pasien sudah memegang Tiket Menunggu untuk sesi yang sama.
- [ ] Pasien boleh memesan Poli lain di hari yang sama.
- [ ] Ada query/fungsi "sesi tersedia" yang mengembalikan Sesi Praktik untuk satu Dokter dan rentang tanggal (jam dan apakah pemesanan masih dibuka). Hasilnya bisa dibaca anonim.
- [ ] Halaman Pesan Tiket: pilih Poli, lalu Dokter aktif, lalu tanggal, lalu Sesi Praktik. Tanggal tanpa jadwal menampilkan hari praktik Dokter. Penolakan tampil dalam bahasa Indonesia, dan tautan "Pesan tiket" dari kartu dokter tetap mengisi Dokter otomatis.
- [ ] Tiket Saya dan kartu tiket baru menampilkan `A-001`, Dokter, Poli, tanggal, jam WITA, dan Status Tiket.
- [ ] Panel Admin tetap menampilkan semua Tiket per tanggal dengan nama dan email Pasien, memakai model baru.
- [ ] Data dokter berbasis JSON di frontend dihapus; semua tampilan dokter membaca database.
- [ ] Tes pgTAP menutup penomoran berurutan dan terpisah per sesi/dokter, setiap alasan penolakan di atas, dan RLS (Pasien hanya melihat Tiket sendiri, insert langsung ditolak). Format `A-001` dan pemetaan kode galat ke pesan Indonesia ditutup `node --test`.
