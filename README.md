# RS Sehat Sentosa

Website rumah sakit fiktif yang dibangun dengan React + Supabase sebagai proyek portofolio. Seluruh data (dokter, layanan, alamat) adalah data dummy.

## Fitur (Fase 1)
- Beranda dengan layanan unggulan
- Daftar layanan / poliklinik
- Jadwal dokter dengan filter poli, hari, dan nama; filter tersimpan di URL sehingga bisa dibagikan
- Kontak, jam besuk, dan peta lokasi
- Tombol IGD yang selalu terlihat di semua halaman

## Fitur (Fase 2)
- Daftar & masuk dengan email/password atau akun Google (Supabase Auth)
- Dua role: **pasien** (memesan tiket, melihat tiket sendiri) dan **admin** (melihat semua tiket, mengubah status)
- Pemesanan tiket: layanan → dokter → tanggal; jam praktik otomatis dari jadwal dokter
- Nomor antrean dibuat di database, urut per dokter per tanggal, aman dari pemesanan bersamaan
- Hak akses dijaga Row Level Security (RLS) di database, bukan hanya di tampilan

## Setup Supabase (sekali saja)
1. Buat project gratis di [supabase.com](https://supabase.com).
2. Terapkan skema database dari folder `supabase/migrations` (lihat bagian **Database & tes** di bawah).
3. **Project Settings → API**: salin *Project URL* dan *anon public key* ke file `.env` (contoh di `.env.example`).
4. **Authentication → URL Configuration**:
   - *Site URL*: `https://axcels81.github.io/rs-sehat/`
   - *Redirect URLs*: tambahkan juga `http://localhost:5173/`
5. Login Google:
   - Di [Google Cloud Console](https://console.cloud.google.com/) → *APIs & Services → Credentials* → *Create OAuth client ID* (Web application).
   - *Authorized redirect URI*: `https://<project-ref>.supabase.co/auth/v1/callback` (tertera di Supabase → Authentication → Providers → Google).
   - Salin *Client ID* & *Client Secret* ke Supabase → Authentication → Providers → **Google** → Enable.
6. Daftar/masuk sekali dengan akunmu, lalu jadikan admin lewat SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where email = 'emailkamu@gmail.com';
   ```
7. Untuk deploy: di repo GitHub → *Settings → Secrets and variables → Actions → Variables*, tambahkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.

> *anon key* memang aman berada di frontend; keamanan data dijaga oleh RLS. Jangan pernah memakai *service_role key* di frontend.

## Menjalankan
```bash
npm install
npm run dev     # server lokal
npm test        # tes logika JavaScript
npm run build   # build produksi ke dist/
```

## Database & tes
Skema database ada di `supabase/migrations/` dan menjadi satu-satunya sumber kebenaran.
Tes aturan database (RLS, nomor antrean, dll.) ditulis dengan pgTAP di `supabase/tests/`.

Prasyarat: **Docker Desktop** berjalan, dan Supabase CLI sudah terpasang sebagai dev dependency (`npm install`).
Di Windows PowerShell pakai `npx.cmd`, di terminal lain cukup `npx`.

```bash
npx supabase start      # Supabase lokal di Docker (pertama kali butuh beberapa menit)
npx supabase test db    # jalankan semua tes pgTAP
npx supabase db reset   # bangun ulang database lokal dari migrasi
npx supabase stop
```

Menerapkan migrasi ke project Supabase online:
```bash
npx supabase login
npx supabase link --project-ref <project-ref>   # project-ref ada di URL dashboard
npx supabase db push
```
Project yang dulu sudah menjalankan `schema.sql` secara manual: tandai migrasi awal sebagai sudah diterapkan
(sekali saja) sebelum `db push`, supaya tabelnya tidak dibuat dua kali:
```bash
npx supabase migration repair --status applied 20261128000000
```

Tes database baru ditulis di `supabase/tests/*.test.sql`, dibuka dengan `begin; \ir _helpers.psql` dan ditutup `rollback;`.
Helper `tests.buat_pengguna`, `tests.sebagai`, `tests.sebagai_anon`, dan `tests.sebagai_postgres` dipakai untuk bertindak
sebagai Pasien, Admin, atau pengunjung.

## Deploy
Push ke branch `main`. Workflow `.github/workflows/deploy.yml` akan menjalankan tes JavaScript dan tes database, build, lalu deploy ke GitHub Pages.
Sebelumnya, aktifkan di repo: **Settings → Pages → Source: GitHub Actions**.

## Teknologi
React, React Router (HashRouter), Vite, Supabase (Auth + Postgres + RLS), CSS biasa.

## Gambar
Ilustrasi di `public/images/` (`hero.svg`, `team.svg`) bisa diganti foto asli, misalnya dari Unsplash atau Pexels yang gratis untuk dipakai.
Simpan dengan nama yang sama, atau ubah `src` di `src/pages/Home.jsx`.
