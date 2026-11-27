# 07: Admin mengelola Dokter dan Jadwal Praktik

**What to build:** Di Panel Admin, Admin menambah dan mengedit Dokter (nama, Poli, Kode Dokter), menonaktifkan dan mengaktifkan kembali Dokter, serta menambah, mengedit, dan menonaktifkan Jadwal Praktik beserta Kuota-nya. Semua perubahan hanya berlaku ke depan: Tiket yang sudah ada tidak ikut berubah.

**Blocked by:** 04: Kuota dan sisa tiket

**Status:** ready-for-agent

- [ ] Hanya Admin yang bisa membuat dan mengubah Dokter serta Jadwal Praktik (RLS). Penghapusan permanen tidak diizinkan; yang ada hanya menonaktifkan.
- [ ] Kode Dokter harus unik. Kode Dokter tidak bisa diubah selama Dokter itu masih punya Tiket Menunggu.
- [ ] Menonaktifkan Dokter ditolak selama masih ada Tiket Menunggu. Dokter nonaktif hilang dari halaman publik dan pemesanan, tetapi riwayat Tiket-nya tetap ada. Dokter bisa diaktifkan kembali.
- [ ] Satu Dokter boleh punya lebih dari satu Jadwal Praktik di hari yang sama, tetapi Jadwal Praktik aktif yang jamnya tumpang tindih ditolak.
- [ ] Mengubah hari, jam, atau Kuota Jadwal Praktik tidak mengubah Tiket yang sudah ada: Tiket tetap memakai salinan jamnya dan tetap berlaku. Sesi lama yang sudah punya Tiket tetap tampil di Panel Admin.
- [ ] Menurunkan Kuota di bawah jumlah Tiket yang ada hanya memblokir pemesanan baru.
- [ ] Menonaktifkan Jadwal Praktik menutup pemesanan ke depan, sedangkan Tiket yang sudah ada tetap berjalan.
- [ ] Panel Admin punya bagian Dokter dan Jadwal Praktik dengan form tervalidasi dan pesan galat dalam bahasa Indonesia.
- [ ] Tes pgTAP menutup: Kode Dokter ganda; perubahan Kode Dokter dan penonaktifan ditolak saat ada Tiket Menunggu; jadwal tumpang tindih ditolak; dua sesi dalam sehari diterima; Tiket lama tetap utuh setelah hari jadwal diubah; penurunan Kuota memblokir hanya pemesanan baru; Pasien tidak bisa menulis Dokter atau Jadwal Praktik.
