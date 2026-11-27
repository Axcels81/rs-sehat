# Spec: Tiket per Sesi Praktik, Kuota, dan Pengelolaan Jadwal oleh Admin

Status: ready-for-agent

## Problem Statement

Pasien sudah bisa login dan memesan Tiket, tetapi aturannya belum mencerminkan cara rumah sakit bekerja:

- Nomor Antrean dihitung per dokter per tanggal tanpa Kode Dokter, sehingga di loket "nomor 001 Poli Umum" bisa berarti dua pasien berbeda.
- Tidak ada Kuota, jadi satu Sesi Praktik bisa menerima ratusan Tiket, dan pemesanan tetap terbuka saat sesi sedang berlangsung.
- Pasien tidak bisa membatalkan Tiket sendiri, dan pasien yang tidak datang statusnya tetap "Menunggu" selamanya.
- Satu Pasien bisa memesan berkali-kali untuk sesi yang sama.
- Jadwal Praktik tertanam di kode, sehingga Admin tidak bisa mengubah jadwal, menambah dokter, atau meniadakan sesi saat dokter cuti, dan server tidak bisa memeriksa apakah dokter benar-benar praktik pada hari yang dipesan.

## Solution

Tiket menjadi milik satu **Sesi Praktik**, yaitu satu kejadian nyata dari Jadwal Praktik seorang Dokter. Database menjadi satu-satunya penjaga aturan:

- Nomor Antrean urut per Sesi Praktik dan ditampilkan bersama Kode Dokter (mis. A-001).
- Setiap Jadwal Praktik punya Kuota. Pasien melihat sisa tiket saat memesan, dan pemesanan ditutup saat Sesi Praktik dimulai.
- Pasien boleh membatalkan Tiket sampai Sesi Praktik dimulai. Setiap Tiket Batal mencatat Pembatal-nya (Pasien atau Rumah Sakit).
- Status Tiket lengkap: Menunggu, Hadir, Batal, Tidak Hadir. Admin menandai Hadir/Tidak Hadir, dan Panel Admin menyorot sesi yang sudah lewat tapi masih punya Tiket Menunggu.
- Admin mengelola Dokter (termasuk Kode Dokter dan menonaktifkan Dokter) serta Jadwal Praktik dan Kuota-nya lewat aplikasi, dan bisa meniadakan satu Sesi Praktik sebelum dimulai.
- Perubahan Jadwal Praktik dan Kuota hanya berlaku ke depan. Tiket yang sudah ada tidak ikut berubah.

## User Stories

### Pasien: melihat dan memesan

1. As a Pasien, I want to choose a Poli first, so that I only see Dokter relevant to my complaint.
2. As a Pasien, I want to see only active Dokter in the chosen Poli, so that I never book a Dokter who no longer practices here.
3. As a Pasien, I want to pick a date and see every Sesi Praktik of that Dokter on that date, so that I can choose between a morning and an evening session.
4. As a Pasien, I want each Sesi Praktik to show its hours in WITA, so that I know exactly when to come.
5. As a Pasien, I want to see the remaining Kuota for each Sesi Praktik ("Sisa 4 dari 20"), so that I can pick another date before a session fills up.
6. As a Pasien, I want a full Sesi Praktik to be shown as full and not bookable, so that I don't waste time trying.
7. As a Pasien, I want a Sesi Ditiadakan to be shown as unavailable, so that I don't book a session that won't happen.
8. As a Pasien, I want a Sesi Praktik that has already started to be closed for booking, so that I'm directed to the loket for same-day walk-ins instead.
9. As a Pasien, I want dates where the Dokter has no Jadwal Praktik to tell me which days the Dokter does practice, so that I can pick a valid date quickly.
10. As a Pasien, I want to receive a Tiket with a Nomor Antrean prefixed by the Kode Dokter (e.g. A-001), so that I can't be confused with another Dokter's patients in the same Poli.
11. As a Pasien, I want my Nomor Antrean to be assigned by the system in order of booking, so that the queue is fair.
12. As a Pasien, I want to be stopped from booking a second Tiket for the same Sesi Praktik while my first one is still Menunggu, so that I don't take two places by mistake.
13. As a Pasien, I want to still be able to book a different Poli on the same day, so that I can see two specialists in one visit.
14. As a Pasien, I want to book again for a Sesi Praktik after cancelling my earlier Tiket for it, so that a cancellation doesn't lock me out.
15. As a Pasien, I want clear Indonesian error messages when a booking is refused (penuh, sudah dimulai, ditiadakan, sudah punya tiket), so that I know what to do next.
16. As a Pasien, I want to be able to book a session up to a reasonable distance in the future, so that I can plan ahead. (Limit: see Implementation Decisions.)

### Pasien: mengelola Tiket

17. As a Pasien, I want to see all my Tiket, newest first, with Dokter, Poli, tanggal, jam, Nomor Antrean, and Status Tiket, so that I have everything I need for my visit.
18. As a Pasien, I want to cancel my own Tiket until its Sesi Praktik starts, so that my place goes to someone else when I can't come.
19. As a Pasien, I want the cancel button to disappear once the Sesi Praktik has started, so that I'm not offered an action that will fail.
20. As a Pasien, I want to see "Dibatalkan oleh rumah sakit" on a Tiket the hospital cancelled, so that I know it wasn't my mistake.
21. As a Pasien, I want a cancelled Tiket to free up Kuota without changing other patients' Nomor Antrean, so that the queue stays stable.
22. As a Pasien, I want never to see or change another Pasien's Tiket, so that my visits stay private.

### Admin: Tiket

23. As an Admin, I want to see all Tiket for a chosen date grouped by Sesi Praktik and ordered by Nomor Antrean, so that I can run the loket.
24. As an Admin, I want each Tiket row to show the Pasien's name and email, so that I can identify who arrived.
25. As an Admin, I want to mark a Tiket as Hadir, so that the queue reflects who arrived.
26. As an Admin, I want to mark a Tiket as Tidak Hadir after its Sesi Praktik has ended, so that reports distinguish no-shows from unanswered queues.
27. As an Admin, I want to be prevented from marking Tidak Hadir before the Sesi Praktik ends, so that a late patient isn't wrongly marked.
28. As an Admin, I want to cancel an individual Tiket with the Pembatal recorded as Rumah Sakit, so that I can handle a Dokter leaving mid-session.
29. As an Admin, I want past Sesi Praktik that still have Menunggu Tiket to be highlighted, so that I remember to mark them.
30. As an Admin, I want to see each Sesi Praktik's used Kuota ("18/20"), so that I know how busy a session is.

### Admin: Dokter

31. As an Admin, I want to add a Dokter with a name, a Poli, and a unique Kode Dokter, so that new doctors can be booked.
32. As an Admin, I want the system to refuse a Kode Dokter that is already used, so that queue numbers stay unambiguous.
33. As an Admin, I want to edit a Dokter's name and Poli, so that I can fix mistakes.
34. As an Admin, I want to be prevented from changing a Kode Dokter while that Dokter still has Menunggu Tiket, so that the number called at the loket matches what patients hold.
35. As an Admin, I want to deactivate a Dokter instead of deleting them, so that their Tiket history is preserved.
36. As an Admin, I want deactivation refused while the Dokter still has Menunggu Tiket, so that no patient holds a Tiket for a doctor who disappeared.
37. As an Admin, I want a deactivated Dokter to disappear from public pages and booking, so that patients can't book them.
38. As an Admin, I want to reactivate a Dokter, so that a returning doctor can be booked again.

### Admin: Jadwal Praktik dan Sesi

39. As an Admin, I want to add a Jadwal Praktik (Dokter, hari, jam mulai, jam selesai, Kuota), so that the Dokter becomes bookable on that day.
40. As an Admin, I want more than one Jadwal Praktik for the same Dokter on the same day, so that morning and evening sessions are possible.
41. As an Admin, I want overlapping Jadwal Praktik for the same Dokter on the same day to be refused, so that a Dokter is never double-booked.
42. As an Admin, I want to change a Jadwal Praktik's day, hours, or Kuota, and have it apply only to Sesi Praktik that have no Tiket yet, so that patients who already booked keep their session.
43. As an Admin, I want lowering a Kuota below the current number of Tiket to only block new bookings, so that no existing Tiket is invalidated.
44. As an Admin, I want to deactivate a Jadwal Praktik, so that future sessions stop being bookable while existing Tiket still run.
45. As an Admin, I want to mark a single Sesi Praktik as Sesi Ditiadakan before it starts, so that I can handle leave or public holidays without touching the weekly Jadwal Praktik.
46. As an Admin, I want all Menunggu Tiket of a Sesi Ditiadakan to become Batal with Pembatal Rumah Sakit, so that patients are informed automatically.
47. As an Admin, I want meniadakan to be refused once the Sesi Praktik has started, so that sessions already in progress are handled ticket by ticket.

### Publik dan keamanan

48. As a visitor, I want the public Jadwal Dokter page to show active Dokter and their Jadwal Praktik from the database, so that what I read is what I can book.
49. As a Pasien, I want every rule above enforced by the server, so that nobody can bypass it from DevTools or the API.
50. As the hospital, I want a Pasien never able to make themselves Admin or edit Dokter/Jadwal, so that hospital data stays trustworthy.

## Implementation Decisions

- **The database is the single seam for business rules.** Every rule in this spec is enforced in Postgres (functions, constraints, triggers, RLS). The React app only presents data and calls the database. UI checks are a convenience, never the guard.
- **Time zone:** all Jadwal Praktik hours and every "sudah dimulai / sudah berakhir" comparison use WITA (Asia/Makassar), regardless of the server's or browser's zone.
- **Data model** (names here describe concepts; exact names follow the glossary):
  - **Poli**: a fixed, seeded reference list (the current six). No admin UI. Dokter reference it.
  - **Dokter**: name, Poli, Kode Dokter (unique, short uppercase), active flag.
  - **Jadwal Praktik**: Dokter, hari (weekday), jam mulai, jam selesai, Kuota, active flag. Same Dokter + same hari must not overlap among active Jadwal Praktik.
  - **Sesi Praktik** is *not* stored as its own row. It is identified by (Jadwal Praktik, tanggal) where the tanggal's weekday matches the Jadwal Praktik's hari.
  - **Sesi Ditiadakan**: a record of (Jadwal Praktik, tanggal), who did it, and when.
  - **Tiket** (replaces today's "bookings"): Pasien, Jadwal Praktik, tanggal, a **snapshot of jam mulai/jam selesai** taken at booking, Nomor Antrean, Status Tiket (`menunggu`, `hadir`, `batal`, `tidak_hadir`), Pembatal (`pasien` / `rumah_sakit`, set only when Batal), timestamps.
  - Because each Tiket snapshots its hours, a later change to the Jadwal Praktik "applies only forward": existing Tiket keep their session, and the changed Jadwal Praktik governs new bookings only. A session counts as "has Tiket" when any non-Batal Tiket exists for (Jadwal Praktik, tanggal).
- **Writes to Tiket go only through database functions** (direct insert/update on Tiket is revoked for clients):
  - *pesan tiket* (Jadwal Praktik, tanggal) → the new Tiket. It refuses when: the Dokter or Jadwal Praktik is inactive; the weekday doesn't match; the Sesi Praktik has started (or the tanggal is past); the session is a Sesi Ditiadakan; non-Batal Tiket ≥ current Kuota; the Pasien already holds a Menunggu Tiket for that session; or the tanggal is more than 30 days ahead. It assigns the next Nomor Antrean as max+1 within the session (Batal numbers are never reused), serialised per session so concurrent bookings can't collide.
  - *batalkan tiket* (Tiket): a Pasien may cancel their own Menunggu Tiket before the session starts (Pembatal = Pasien). An Admin may cancel any Menunggu Tiket at any time (Pembatal = Rumah Sakit).
  - *ubah status tiket* (Tiket, status), Admin only: Menunggu → Hadir anytime on the session date; Menunggu → Tidak Hadir only after the session ends; Hadir ↔ Menunggu allowed as a correction; Batal is final.
  - *tiadakan sesi* (Jadwal Praktik, tanggal), Admin only, refused once the session has started. It records the Sesi Ditiadakan and turns every Menunggu Tiket in it into Batal (Pembatal = Rumah Sakit) atomically.
- **Reads:**
  - A *sesi tersedia* query (Dokter or Poli, date range) returns each Sesi Praktik with hours, Kuota, used count, remaining count, whether it is ditiadakan, and whether booking is still open. It is readable by anyone, since it powers the public pages too.
  - Pasien read only their own Tiket. Admin reads all Tiket with the Pasien's name and email.
  - Active Dokter and active Jadwal Praktik are publicly readable. Inactive ones are visible to Admin only.
- **Admin writes to Dokter and Jadwal Praktik** use the tables directly under RLS (Admin only), with database-level guards: unique Kode Dokter; no Kode Dokter change while Menunggu Tiket exist; no deactivation of a Dokter while Menunggu Tiket exist; no overlapping active Jadwal Praktik. Hard deletes of Dokter and Jadwal Praktik are not allowed; deactivate instead.
- **Roles** stay as today: profiles with role `patient` | `admin`, new accounts are `patient`, and role is changeable only via SQL by the project owner. No client path changes role.
- **Schema management** moves from the single hand-run SQL file to Supabase CLI migrations, so the same schema runs locally (for tests) and in the hosted project. The existing booking data is dummy and is dropped. Profiles are kept.
- **Seed data:** the current seven Dokter and their Jadwal Praktik become seed rows, with Kode Dokter A–G and Kuota 20 by default. The frontend's doctor JSON is removed. The Poli list stays as fixed data.
- **Frontend changes:**
  - Jadwal Dokter page reads from the database.
  - Pesan Tiket flow: Poli → Dokter → tanggal → pick a Sesi Praktik with sisa Kuota.
  - Tiket shows `<Kode Dokter>-<NNN>`.
  - Tiket Saya gets a cancel action until the session starts, and shows the Pembatal.
  - Panel Admin gets three areas: Tiket per tanggal (grouped by Sesi Praktik, highlight past sessions with Menunggu), Dokter (add/edit/activate/deactivate), and Jadwal Praktik (add/edit/deactivate, meniadakan a date).
- Error messages from database functions are stable machine codes that the frontend maps to Indonesian text.

## Testing Decisions

- **A good test** exercises a rule through the same interface the app uses (call the database function or query as a specific Pasien or Admin) and asserts the observable outcome: the returned Tiket, the refusal code, or the rows that user can see. Tests never assert on internal helper functions, trigger names, or table internals that a refactor could change.
- **Primary suite: pgTAP via `supabase test db`** against a fresh local Supabase in Docker. Each test sets the acting user (Pasien A, Pasien B, Admin, anonymous) and covers:
  - pesan tiket: sequential Nomor Antrean per session; separate numbering per Dokter and per session on the same day; refusal when full, started, past, ditiadakan, wrong weekday, inactive Dokter/Jadwal, more than 30 days ahead, or a duplicate Menunggu; rebooking after Batal; a Batal number is not reused; Kuota freed by Batal.
  - batalkan tiket: Pasien before start succeeds with Pembatal Pasien; after start it is refused; another Pasien's Tiket is refused; Admin cancel records Rumah Sakit.
  - ubah status tiket: Admin only; Tidak Hadir refused before the session ends; Batal is final.
  - tiadakan sesi: all Menunggu → Batal (Rumah Sakit); refused after start; booking afterwards refused.
  - Admin guards: duplicate Kode Dokter; Kode change and deactivation refused with Menunggu Tiket; overlapping Jadwal refused; lowering Kuota keeps existing Tiket but blocks new ones; changing a Jadwal's day leaves existing Tiket intact.
  - RLS: Pasien sees only own Tiket; Pasien cannot write Dokter/Jadwal/roles or insert Tiket directly; anonymous users can read active Dokter/Jadwal and sesi tersedia only.
- Time-dependent cases use dates relative to the current WITA date (e.g. +7 days for open sessions, past dates seeded directly as fixtures for "already started/ended"), so tests never depend on the hour they run.
- **Secondary suite: `node --test`** keeps covering pure frontend logic (prior art: the existing filterDoctors and schedule tests), e.g. formatting `A-001` and mapping error codes to Indonesian messages.
- The GitHub Actions workflow runs both suites before building and deploying.
- **Prior art:** there are no database tests yet; the pgTAP suite is new. The JS tests follow the existing `node --test` files.

## Out of Scope

- Booking a Tiket on behalf of another person (one account = one Pasien).
- "Selesai diperiksa", medical records, diagnoses.
- Automatic Tidak Hadir; it stays a manual Admin action.
- Notifications (email/WhatsApp) for bookings, cancellations, or Sesi Ditiadakan.
- Managing Poli from the app.
- Walk-in registration at the loket and live queue calling display.
- Payments, BPJS, forgot-password, profile editing.
- Changing a user's role from the app.

## Further Notes

- Domain vocabulary follows `CONTEXT.md`: Poli, Layanan, Dokter, Kode Dokter, Jadwal Praktik, Sesi Praktik, Sesi Ditiadakan, Kuota, Tiket, Nomor Antrean, Status Tiket, Pembatal, Pasien, Admin. Avoid "booking", "slot", "service", "user".
- Running the DB tests requires Docker Desktop and the Supabase CLI on the developer's machine. Document this in the README.
- The 30-day booking horizon was not discussed in grilling; it is a small default chosen to keep the "sesi tersedia" query bounded. Change it if needed.
