-- Skema awal: profil + role, Tiket (tabel bookings), nomor antrean, dan RLS.
-- Sama persis dengan supabase/schema.sql lama yang dulu dijalankan manual di SQL Editor.

-- 1. Profil + role. Setiap akun baru otomatis jadi 'patient'.
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null default '',
  email text not null default '',
  role text not null default 'patient' check (role in ('patient', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- Sign up email mengirim full_name; Google mengirim full_name / name
  insert into public.profiles (id, full_name, email)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
          coalesce(new.email, ''));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- security definer supaya policy bisa cek role tanpa terjebak RLS tabel profiles sendiri
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- 2. Tiket kunjungan
create table public.bookings (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  service_id text not null,
  doctor_id int not null,
  visit_date date not null,
  visit_time text not null,
  queue_number int not null default 0,
  status text not null default 'menunggu' check (status in ('menunggu', 'hadir', 'batal')),
  created_at timestamptz not null default now(),
  unique (doctor_id, visit_date, queue_number)
);

-- Nomor antrean dibuat server: urut per dokter per tanggal, aman walau dua pasien memesan bersamaan.
-- shortcut: jadwal dokter masih di doctors.json, jadi server tidak mengecek hari praktik; pindahkan dokter ke tabel bila perlu.
create or replace function public.assign_queue_number() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.visit_date < current_date then
    raise exception 'Tanggal kunjungan sudah lewat';
  end if;
  perform pg_advisory_xact_lock(hashtext(new.doctor_id::text || new.visit_date::text));
  select coalesce(max(queue_number), 0) + 1 into new.queue_number
    from public.bookings where doctor_id = new.doctor_id and visit_date = new.visit_date;
  new.status := 'menunggu';
  new.user_id := auth.uid(); -- pasien tidak bisa memesan atas nama orang lain
  return new;
end $$;

create trigger before_booking_insert before insert on public.bookings
  for each row execute function public.assign_queue_number();

-- 3. Row Level Security
alter table public.profiles enable row level security;
alter table public.bookings enable row level security;

create policy "lihat profil sendiri atau admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

create policy "lihat tiket sendiri atau admin" on public.bookings
  for select using (user_id = auth.uid() or public.is_admin());
create policy "pasien login boleh memesan" on public.bookings
  for insert to authenticated with check (true); -- user_id dipaksa oleh trigger
create policy "hanya admin mengubah status" on public.bookings
  for update using (public.is_admin()) with check (public.is_admin());

-- 4. Jadikan akunmu admin (setelah daftar/login sekali), ganti emailnya:
-- update public.profiles set role = 'admin' where email = 'emailkamu@gmail.com';
