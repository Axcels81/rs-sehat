# RS Sehat Sentosa

Website rumah sakit fiktif: informasi publik dan pemesanan tiket rawat jalan oleh pasien, dikelola oleh admin.

## Pelayanan

**Poli**:
Unit rawat jalan tempat dokter praktik dan satu-satunya tempat yang bisa dipesan tiketnya (mis. Poli Umum, Poli Anak).
_Avoid_: Poliklinik, Service

**Layanan**:
Istilah umum untuk semua yang disediakan rumah sakit, termasuk yang tidak bisa dipesan lewat tiket (IGD, laboratorium, rawat inap). Setiap Poli adalah Layanan, tetapi tidak sebaliknya.
_Avoid_: Service

**Dokter**:
Tenaga medis yang praktik di satu Poli dan memiliki Kode Dokter. Dokter yang Nonaktif tidak bisa dipesan dan tidak tampil di halaman publik, tetapi riwayat Tiketnya tetap ada.
_Avoid_: Dokter dihapus

**Kode Dokter**:
Huruf pendek yang unik di seluruh rumah sakit untuk satu Dokter, dipakai sebagai awalan Nomor Antrean.
_Avoid_: Kode poli

**Jadwal Praktik**:
Pola mingguan kapan seorang dokter praktik di Poli-nya (hari dan jam), beserta Kuota-nya. Dikelola oleh Admin.
_Avoid_: Jadwal dokter (bila yang dimaksud satu kejadian)

**Sesi Praktik**:
Satu kejadian nyata dari Jadwal Praktik: satu dokter, satu tanggal, satu rentang jam. Seorang dokter bisa punya lebih dari satu Sesi Praktik di hari yang sama.
_Avoid_: Slot, shift

**Sesi Ditiadakan**:
Sesi Praktik yang dibatalkan Admin sebelum dimulai, untuk satu tanggal (mis. dokter cuti, libur nasional), tanpa mengubah Jadwal Praktik-nya.
_Avoid_: Sesi batal, sesi libur

**Kuota**:
Jumlah maksimal Tiket yang bukan Batal dalam satu Sesi Praktik, ditentukan per Jadwal Praktik.
_Avoid_: Kapasitas, limit

## Pemesanan

**Tiket**:
Hak satu Pasien untuk datang ke satu Sesi Praktik, ditandai Nomor Antrean.
_Avoid_: Booking, reservasi, janji temu

**Nomor Antrean**:
Urutan Tiket di dalam satu Sesi Praktik, mulai dari 1, ditampilkan bersama kode dokter (mis. A-001) agar tidak tertukar antar dokter di Poli yang sama.
_Avoid_: Nomor urut, nomor tiket

**Status Tiket**:
Salah satu dari Menunggu (awal), Hadir, Batal (dibatalkan Pasien sebelum Sesi Praktik dimulai, atau oleh Admin), atau Tidak Hadir (ditandai Admin setelah Sesi Praktik berakhir tanpa Pasien datang).
_Avoid_: Selesai, diperiksa

**Pembatal**:
Pihak yang membuat Tiket menjadi Batal: Pasien atau Rumah Sakit (Admin, termasuk lewat Sesi Ditiadakan).
_Avoid_: Alasan batal

## Pengguna

**Pasien**:
Satu orang yang memiliki satu akun dan memesan Tiket untuk dirinya sendiri; memesan atas nama orang lain tidak didukung.
_Avoid_: User, pengguna, akun

**Admin**:
Petugas rumah sakit yang melihat semua Tiket, mengubah Status Tiket, serta mengelola Dokter dan Jadwal Praktik.
_Avoid_: Operator, petugas loket
