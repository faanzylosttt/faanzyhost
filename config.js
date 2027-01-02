-- =====================================================
-- ZYANOX STUDIO - Supabase SQL Setup (Full)
-- Jalankan di Supabase -> SQL Editor
-- Aman di-run berulang kali (idempotent)
-- =====================================================

create extension if not exists "pgcrypto";

-- ============== TABLES ==============
create table if not exists public.links (
  id bigserial primary key,
  name text not null,
  url text not null,
  icon text default 'LK',
  description text,
  category text default 'general',
  order_index int default 0,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.products (
  id bigserial primary key,
  name text not null,
  description text,
  price numeric default 0,
  category text default 'umum',
  image_url text,
  link text,
  stock int default 0,
  featured boolean default false,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.announcements (
  id bigserial primary key,
  title text not null,
  body text,
  pinned boolean default false,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.banners (
  id bigserial primary key,
  title text,
  subtitle text,
  image_url text,
  link text,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.settings (
  key text primary key,
  value jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists public.donations (
  id bigserial primary key,
  donor_name text default 'Anonim',
  message text,
  amount numeric not null check (amount > 0),
  status text default 'pending' check (status in ('pending','paid','failed','expired')),
  reference text unique,
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id bigserial primary key,
  name text,
  email text,
  subject text,
  message text,
  read boolean default false,
  created_at timestamptz default now()
);

-- ============== INDEXES ==============
create index if not exists idx_links_active on public.links(active, order_index);
create index if not exists idx_products_active on public.products(active, featured);
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_announcements_active on public.announcements(active, pinned);
create index if not exists idx_donations_status on public.donations(status, created_at desc);
create index if not exists idx_messages_created on public.messages(created_at desc);

-- ============== RLS ==============
alter table public.links enable row level security;
alter table public.products enable row level security;
alter table public.announcements enable row level security;
alter table public.banners enable row level security;
alter table public.settings enable row level security;
alter table public.donations enable row level security;
alter table public.messages enable row level security;

-- Drop dulu policy lama (supaya aman di-rerun)
drop policy if exists "public_read_links" on public.links;
drop policy if exists "public_read_products" on public.products;
drop policy if exists "public_read_announcements" on public.announcements;
drop policy if exists "public_read_banners" on public.banners;
drop policy if exists "public_read_settings" on public.settings;
drop policy if exists "public_read_paid_donations" on public.donations;
drop policy if exists "public_insert_donations" on public.donations;
drop policy if exists "public_insert_messages" on public.messages;

-- Public read policies (publishable key)
create policy "public_read_links" on public.links for select using (active = true);
create policy "public_read_products" on public.products for select using (active = true);
create policy "public_read_announcements" on public.announcements for select using (active = true);
create policy "public_read_banners" on public.banners for select using (active = true);
create policy "public_read_settings" on public.settings for select using (key = 'site');
create policy "public_read_paid_donations" on public.donations for select using (status = 'paid');

-- Public insert policies (form donasi & kontak pengunjung)
create policy "public_insert_donations" on public.donations for insert with check (true);
create policy "public_insert_messages" on public.messages for insert with check (true);

-- NOTE: Admin CRUD pakai SECRET KEY (service_role) yang bypass RLS otomatis.
-- Untuk produksi pindahkan secret key ke backend.

-- ============== SEED DATA ==============
do $$
begin
  if not exists (select 1 from public.links limit 1) then
    insert into public.links (name, url, icon, description, category, order_index, active) values
      ('WhatsApp', 'https://wa.me/6285166509026', 'WA', 'Chat langsung via WhatsApp', 'contact', 1, true),
      ('Telegram', 'https://t.me/Faanzy18', 'TG', 'Hubungi via Telegram', 'contact', 2, true),
      ('GitHub', 'https://github.com/faanzylosttt', 'GH', 'Repositori kode', 'social', 3, true),
      ('Threads', 'https://www.threads.com/@pt.clontong', 'TH', 'Update di Threads', 'social', 4, true),
      ('Facebook', 'https://www.facebook.com/share/1FXFAwYdR3/', 'FB', 'Profil Facebook', 'social', 5, true),
      ('TikTok', 'https://tiktok.com/@zyanox.studio', 'TT', 'Konten TikTok', 'social', 6, true),
      ('Instagram', 'https://www.instagram.com/zyanox.studio', 'IG', 'Instagram', 'social', 7, true),
      ('YouTube', 'https://youtube.com/@zyan.studio', 'YT', 'Channel YouTube', 'social', 8, true),
      ('ZyanTopup', 'https://zyantopup.fireflazz.com', 'ST', 'Top up game dan voucher', 'shop', 9, true);
  end if;

  if not exists (select 1 from public.products limit 1) then
    insert into public.products (name, description, price, category, image_url, link, stock, featured, active) values
      ('Token AI', 'Token untuk layanan AI premium (ChatGPT, Claude, dll)', 25000, 'ai', '', 'https://zyantopup.fireflazz.com', 999, true, true),
      ('VPS', 'Virtual Private Server performa tinggi', 50000, 'hosting', '', 'https://zyantopup.fireflazz.com', 50, true, true),
      ('Hosting', 'Web hosting cepat dan aman', 30000, 'hosting', '', 'https://zyantopup.fireflazz.com', 100, true, true),
      ('Domain', 'Registrasi domain .com, .id, .net, dll', 150000, 'domain', '', 'https://zyantopup.fireflazz.com', 100, false, true);
  end if;

  if not exists (select 1 from public.announcements limit 1) then
    insert into public.announcements (title, body, pinned, active) values
      ('Selamat datang di Zyanox Studio', 'Website baru kami sudah live. Terima kasih atas dukungan kalian semua.', true, true);
  end if;

  if not exists (select 1 from public.banners limit 1) then
    insert into public.banners (title, subtitle, image_url, link, active) values
      ('Top Up Game dan Voucher', 'Proses cepat, harga bersaing', '', 'https://zyantopup.fireflazz.com', true);
  end if;

  insert into public.settings (key, value) values (
    'site',
    '{"title":"Zyanox Studio","tagline":"Digital Studio - Top Up - AI - VPS - Hosting","bio":"Studio digital yang menyediakan layanan top up game, token AI, VPS, hosting, domain, dan produk digital lainnya.","avatar_url":"","qris_image_url":"","qris_string":"","primary_color":"#ff6b35","telegram":{"enabled":false,"bot_token":"","chat_id":""}}'::jsonb
  ) on conflict (key) do nothing;
end $$;

-- ============== SELESAI ==============
-- Website sekarang langsung terhubung ke data di atas.
-- Login admin: buka #/admin, password default "admin123" (ganti di config.js)