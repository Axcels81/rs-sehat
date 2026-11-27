# 08: Meniadakan Sesi Praktik

**What to build:** Dari tampilan per sesi di Panel Admin, Admin meniadakan satu Sesi Praktik yang belum dimulai (mis. dokter cuti atau libur nasional) tanpa mengubah Jadwal Praktik-nya. Semua Tiket Menunggu di sesi itu otomatis menjadi Batal dengan Pembatal Rumah Sakit. Pasien melihat sesi itu sebagai ditiadakan dan tidak bisa memesannya.

**Blocked by:** 04: Kuota dan sisa tiket; 05: Pasien membatalkan tiket dan Pembatal dicatat; 06: Admin menandai Hadir/Tidak Hadir, tampilan per sesi

**Status:** ready-for-agent

- [ ] Fungsi "tiadakan sesi" (Jadwal Praktik, tanggal) hanya untuk Admin. Fungsi ini mencatat Sesi Ditiadakan (siapa dan kapan) dan, dalam satu transaksi, mengubah semua Tiket Menunggu di sesi itu menjadi Batal dengan Pembatal = Rumah Sakit.
- [ ] Ditolak bila Sesi Praktik sudah dimulai (WITA), bila sudah ditiadakan sebelumnya, atau bila tanggal tidak cocok dengan hari Jadwal Praktik.
- [ ] "Pesan tiket" menolak Sesi Ditiadakan dengan kode galatnya sendiri. "Sesi tersedia" menandai sesi itu sebagai ditiadakan.
- [ ] Halaman Pesan Tiket menampilkan Sesi Ditiadakan sebagai tidak tersedia. Tiket Saya menampilkan "Dibatalkan oleh rumah sakit" untuk tiket yang terdampak.
- [ ] Panel Admin: setiap Sesi Praktik yang belum dimulai punya aksi "Tiadakan sesi" dengan konfirmasi yang menyebut jumlah Tiket yang akan dibatalkan. Sesi Ditiadakan ditandai jelas.
- [ ] Tes pgTAP menutup: Tiket Menunggu menjadi Batal (Rumah Sakit) sementara Tiket berstatus lain tidak berubah; penolakan setelah sesi dimulai; pemesanan ke Sesi Ditiadakan ditolak; Pasien tidak bisa meniadakan sesi.
