-- =====================================================================
-- PUSAT SEHENTI PPD LIMBANG: PANGKALAN DATA SUPABASE
-- Jalankan sekali di Supabase › SQL Editor › New query › Run.
-- Selamat dijalankan semula (tidak memadam data).
-- =====================================================================

-- Kandungan laman: satu baris untuk data portal, satu untuk carta organisasi.
-- data kosong (null) bermaksud laman masih memaparkan fail asal di GitHub;
-- simpanan pertama dari laman web akan mengisinya.
create table if not exists public.kandungan (
    kunci            text primary key,
    data             jsonb,
    versi            integer not null default 0,
    dikemaskini_pada timestamptz not null default now(),
    dikemaskini_oleh text
);

-- Senarai emel pegawai yang dibenarkan menyunting.
create table if not exists public.penyunting (
    email         text primary key,
    nama          text,
    ditambah_pada timestamptz not null default now()
);

-- Salinan setiap versi lama, untuk memulihkan kesilapan.
create table if not exists public.kandungan_sejarah (
    id               bigint generated always as identity primary key,
    kunci            text not null,
    data             jsonb,
    versi            integer,
    dikemaskini_pada timestamptz,
    dikemaskini_oleh text,
    disimpan_pada    timestamptz not null default now()
);

insert into public.kandungan (kunci) values ('portal'), ('carta')
on conflict (kunci) do nothing;

-- Adakah pengguna yang log masuk ini seorang penyunting?
create or replace function public.adalah_penyunting()
returns boolean
language sql stable security definer set search_path = public
as $$
    select exists (
        select 1 from public.penyunting
        where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    );
$$;

-- Setiap kemas kini: simpan versi lama, naikkan nombor versi, catat siapa.
create or replace function public.kandungan_sebelum_kemaskini()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
    insert into public.kandungan_sejarah (kunci, data, versi, dikemaskini_pada, dikemaskini_oleh)
    values (old.kunci, old.data, old.versi, old.dikemaskini_pada, old.dikemaskini_oleh);
    new.kunci := old.kunci;
    new.versi := old.versi + 1;
    new.dikemaskini_pada := now();
    new.dikemaskini_oleh := auth.jwt() ->> 'email';
    return new;
end;
$$;

drop trigger if exists kandungan_sebelum_kemaskini on public.kandungan;
create trigger kandungan_sebelum_kemaskini
    before update on public.kandungan
    for each row execute function public.kandungan_sebelum_kemaskini();

-- Keselamatan (Row Level Security)
alter table public.kandungan         enable row level security;
alter table public.penyunting        enable row level security;
alter table public.kandungan_sejarah enable row level security;

drop policy if exists "Semua boleh membaca" on public.kandungan;
create policy "Semua boleh membaca" on public.kandungan
    for select using (true);

drop policy if exists "Penyunting boleh mengemas kini" on public.kandungan;
create policy "Penyunting boleh mengemas kini" on public.kandungan
    for update to authenticated
    using (public.adalah_penyunting())
    with check (public.adalah_penyunting());

drop policy if exists "Penyunting boleh melihat sejarah" on public.kandungan_sejarah;
create policy "Penyunting boleh melihat sejarah" on public.kandungan_sejarah
    for select to authenticated using (public.adalah_penyunting());

drop policy if exists "Pegawai melihat rekod sendiri" on public.penyunting;
create policy "Pegawai melihat rekod sendiri" on public.penyunting
    for select to authenticated
    using (lower(email) = lower(auth.jwt() ->> 'email'));

revoke all on public.kandungan, public.penyunting, public.kandungan_sejarah from anon, authenticated;
grant select on public.kandungan to anon, authenticated;
grant update (data) on public.kandungan to authenticated;
grant select on public.kandungan_sejarah, public.penyunting to authenticated;
revoke all on function public.adalah_penyunting() from public, anon;
grant execute on function public.adalah_penyunting() to authenticated;
revoke all on function public.kandungan_sebelum_kemaskini() from public, anon, authenticated;

-- =====================================================================
-- PENYUNTING: tukar emel di bawah kepada emel pegawai sebenar, kemudian Run.
-- Setiap pegawai juga perlu akaun di Authentication › Users › Add user
-- (tandakan "Auto Confirm User") dengan emel yang sama.
-- =====================================================================
-- insert into public.penyunting (email, nama) values
--     ('pegawai1@moe.gov.my', 'Nama Pegawai 1'),
--     ('pegawai2@moe.gov.my', 'Nama Pegawai 2')
-- on conflict (email) do nothing;

-- =====================================================================
-- GAMBAR PEGAWAI (carta organisasi)
-- Gambar disimpan dalam bucket awam "gambar". Semua boleh melihat;
-- hanya penyunting boleh memuat naik atau memadam.
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gambar', 'gambar', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
    set public = true,
        file_size_limit = excluded.file_size_limit,
        allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Penyunting memuat naik gambar" on storage.objects;
create policy "Penyunting memuat naik gambar" on storage.objects
    for insert to authenticated
    with check (bucket_id = 'gambar' and public.adalah_penyunting());

drop policy if exists "Penyunting memadam gambar" on storage.objects;
create policy "Penyunting memadam gambar" on storage.objects
    for delete to authenticated
    using (bucket_id = 'gambar' and public.adalah_penyunting());
