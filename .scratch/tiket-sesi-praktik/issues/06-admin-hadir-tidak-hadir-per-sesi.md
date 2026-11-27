# 06: Admin menandai Hadir/Tidak Hadir, tampilan per sesi

**What to build:** Panel Admin menampilkan Tiket untuk satu tanggal yang dikelompokkan per Sesi Praktik (Dokter, jam, kuota terpakai), diurutkan menurut Nomor Antrean. Admin menandai Pasien Hadir saat datang dan Tidak Hadir setelah sesi berakhir. Sesi yang sudah lewat tapi masih punya Tiket Menunggu diberi sorotan supaya tidak terlupa.

**Blocked by:** 03: Pesan Tiket per Sesi Praktik

**Status:** ready-for-agent

- [ ] Fungsi "ubah status tiket" hanya untuk Admin. Pasien yang mencoba ditolak.
- [ ] Menunggu → Hadir boleh pada tanggal sesi. Hadir → Menunggu boleh sebagai koreksi. Menunggu → Tidak Hadir hanya setelah Sesi Praktik berakhir (WITA). Batal bersifat final; perubahan dari Batal ditolak.
- [ ] Panel Admin: pilih tanggal; Tiket dikelompokkan per Sesi Praktik dengan judul Dokter, Kode Dokter, jam, dan "terpakai/Kuota". Setiap baris menampilkan Nomor Antrean `A-001`, nama dan email Pasien, serta Status Tiket.
- [ ] Pilihan status di UI hanya menampilkan transisi yang sah untuk Tiket itu.
- [ ] Sesi yang sudah berakhir dan masih punya Tiket Menunggu diberi sorotan yang jelas.
- [ ] Tes pgTAP menutup setiap transisi yang sah dan yang ditolak, termasuk Tidak Hadir sebelum sesi berakhir dan penolakan untuk Pasien.
