# 05: Pasien membatalkan tiket dan Pembatal dicatat

**What to build:** Di Tiket Saya, Pasien bisa membatalkan Tiket Menunggu miliknya sampai Sesi Praktik dimulai. Admin juga bisa membatalkan Tiket mana pun. Setiap Tiket Batal mencatat Pembatal-nya (Pasien atau Rumah Sakit), dan Pasien melihat "Dibatalkan oleh rumah sakit" bila RS yang membatalkan.

**Blocked by:** 03: Pesan Tiket per Sesi Praktik

**Status:** ready-for-agent

- [ ] Fungsi "batalkan tiket": Pasien hanya bisa membatalkan Tiket Menunggu miliknya sendiri sebelum Sesi Praktik dimulai (WITA), dengan Pembatal = Pasien.
- [ ] Admin bisa membatalkan Tiket Menunggu mana pun kapan saja, dengan Pembatal = Rumah Sakit.
- [ ] Ditolak dengan kode galat yang stabil: Tiket milik Pasien lain, sesi sudah dimulai (untuk Pasien), Tiket yang tidak berstatus Menunggu.
- [ ] Setelah membatalkan, Pasien bisa memesan ulang Sesi Praktik yang sama dan mendapat Nomor Antrean baru.
- [ ] Tiket Saya menampilkan tombol Batal (dengan konfirmasi) hanya selama Tiket Menunggu dan sesi belum dimulai. Tiket Batal menampilkan siapa Pembatal-nya.
- [ ] Panel Admin punya aksi batalkan untuk Tiket Menunggu.
- [ ] Tes pgTAP menutup semua kasus di atas, termasuk pencatatan Pembatal.
