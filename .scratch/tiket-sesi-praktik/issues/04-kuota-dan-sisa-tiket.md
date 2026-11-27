# 04: Kuota dan sisa tiket

**What to build:** Saat memilih Sesi Praktik, Pasien melihat sisa tiketnya ("Sisa 4 dari 20"). Sesi yang penuh tampil penuh dan tidak bisa dipilih, dan server menolak pemesanan saat Kuota habis. Tiket Batal tidak memakan Kuota.

**Blocked by:** 03: Pesan Tiket per Sesi Praktik

**Status:** ready-for-agent

- [ ] "Sesi tersedia" juga mengembalikan Kuota, jumlah terpakai (Tiket yang bukan Batal), dan sisa untuk setiap Sesi Praktik.
- [ ] "Pesan tiket" menolak dengan kode galat penuh bila Tiket yang bukan Batal sudah sama dengan atau melebihi Kuota Jadwal Praktik saat ini.
- [ ] Tiket berstatus Batal tidak dihitung, jadi pembatalan membuka kembali satu tempat. Nomor Antrean yang sudah terpakai tidak dipakai ulang; tiket berikutnya tetap mendapat max+1.
- [ ] Halaman Pesan Tiket menampilkan "Sisa x dari y" per Sesi Praktik. Sesi penuh dinonaktifkan dengan keterangan "Penuh".
- [ ] Tes pgTAP: pemesanan sampai Kuota berhasil, pemesanan berikutnya ditolak; satu Tiket Batal (fixture) membuka satu tempat; nomor tidak dipakai ulang.
