-- RLS Tiket: Pasien hanya melihat Tiket miliknya, Admin melihat semua, pengunjung tidak melihat apa pun.
begin;
\ir _helpers.psql
select plan(4);

select tests.buat_pengguna('aaaaaaaa-0000-4000-8000-00000000000a', 'pasien.a@test.local');
select tests.buat_pengguna('bbbbbbbb-0000-4000-8000-00000000000b', 'pasien.b@test.local');
select tests.buat_pengguna('cccccccc-0000-4000-8000-00000000000c', 'admin@test.local', p_admin => true);

-- Setiap Pasien memesan satu Tiket lewat jalur yang sama dengan aplikasi
select tests.sebagai('aaaaaaaa-0000-4000-8000-00000000000a');
insert into public.bookings (service_id, doctor_id, visit_date, visit_time)
values ('umum', 1, current_date + 1, '08.00 – 12.00');
select tests.sebagai('bbbbbbbb-0000-4000-8000-00000000000b');
insert into public.bookings (service_id, doctor_id, visit_date, visit_time)
values ('anak', 3, current_date + 1, '09.00 – 12.00');

select tests.sebagai('aaaaaaaa-0000-4000-8000-00000000000a');
select results_eq(
  $$ select user_id from public.bookings $$,
  $$ values ('aaaaaaaa-0000-4000-8000-00000000000a'::uuid) $$,
  'Pasien A hanya melihat Tiket miliknya sendiri'
);

select tests.sebagai('bbbbbbbb-0000-4000-8000-00000000000b');
select results_eq(
  $$ select user_id from public.bookings $$,
  $$ values ('bbbbbbbb-0000-4000-8000-00000000000b'::uuid) $$,
  'Pasien B hanya melihat Tiket miliknya sendiri'
);

select tests.sebagai('cccccccc-0000-4000-8000-00000000000c');
select results_eq(
  $$ select count(*)::int from public.bookings $$,
  $$ values (2) $$,
  'Admin melihat Tiket semua Pasien'
);

select tests.sebagai_anon();
select is_empty(
  $$ select 1 from public.bookings $$,
  'Pengunjung yang belum login tidak melihat Tiket apa pun'
);

select * from finish();
rollback;
