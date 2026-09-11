-- ==============================================================================
-- SCHEMA SUPABASE POUR BAOL UP GRAPHIC (SITE OFFICIEL V1)
-- ==============================================================================

-- 1. Profiles & Utilisateurs Administrateurs
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  role text default 'admin' check (role in ('admin', 'editor')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Projects (Réalisations)
create table if not exists public.projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  client text not null,
  category text not null check (category in ('Branding', 'Affiches', 'Packaging', 'Web', 'Digital', 'Motion')),
  year text not null,
  excerpt text,
  description text,
  challenge text,
  solution text,
  art_direction text,
  results text,
  cover_image text not null,
  gallery jsonb default '[]'::jsonb,
  mockup_images jsonb default '[]'::jsonb,
  featured boolean default false,
  published boolean default true,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Services
create table if not exists public.services (
  id text primary key,
  number text not null,
  title text not null,
  subtitle text,
  description text not null,
  deliverables jsonb default '[]'::jsonb,
  features jsonb default '[]'::jsonb,
  preview_image text,
  display_order integer default 0
);

-- 4. Blog Posts
create table if not exists public.blog_posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  summary text not null,
  content text not null,
  category text not null,
  author_name text not null,
  author_role text,
  author_avatar text,
  read_time text,
  cover_image text not null,
  published boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Testimonials
create table if not exists public.testimonials (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text,
  company text not null,
  quote text not null,
  rating integer default 5,
  avatar text,
  published boolean default true,
  display_order integer default 0
);

-- 6. Contact Requests / Devis
create table if not exists public.contact_requests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  company text,
  phone text,
  whatsapp text,
  email text not null,
  project_type text not null,
  budget text,
  description text not null,
  desired_date text,
  status text default 'new' check (status in ('new', 'contacted', 'archived')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Formations
create table if not exists public.formations (
  id text primary key,
  title text not null,
  edition text not null,
  tagline text,
  description text not null,
  duration text,
  level text,
  modules jsonb default '[]'::jsonb,
  highlights jsonb default '[]'::jsonb,
  is_active boolean default true
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.blog_posts enable row level security;
alter table public.testimonials enable row level security;
alter table public.contact_requests enable row level security;
alter table public.formations enable row level security;

-- Public READ policies (Visiteurs anonymes ont accès en lecture seule aux contenus publiés)
create policy "Allow public read on published projects" 
  on public.projects for select using (published = true);

create policy "Allow public read on services" 
  on public.services for select using (true);

create policy "Allow public read on published blog posts" 
  on public.blog_posts for select using (published = true);

create policy "Allow public read on published testimonials" 
  on public.testimonials for select using (published = true);

create policy "Allow public read on formations" 
  on public.formations for select using (is_active = true);

-- Public INSERT policies (Formulaire de contact pour les prospects)
create policy "Allow public insert into contact_requests" 
  on public.contact_requests for insert with check (true);

-- Admin CRUD policies (Seuls les utilisateurs authentifiés administrateurs peuvent modifier)
create policy "Allow admin full access on projects" 
  on public.projects for all using (auth.role() = 'authenticated');

create policy "Allow admin full access on services" 
  on public.services for all using (auth.role() = 'authenticated');

create policy "Allow admin full access on blog" 
  on public.blog_posts for all using (auth.role() = 'authenticated');

create policy "Allow admin full access on testimonials" 
  on public.testimonials for all using (auth.role() = 'authenticated');

create policy "Allow admin full access on contact_requests" 
  on public.contact_requests for select using (auth.role() = 'authenticated');

create policy "Allow admin full access on formations" 
  on public.formations for all using (auth.role() = 'authenticated');
