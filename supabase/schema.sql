-- ============================================================
-- Rabindra Sah Website — Supabase PostgreSQL Schema
-- Run this SQL once in your Supabase Dashboard -> SQL Editor
-- ============================================================

-- 1. Key-value JSONB store for CMS content, bookings, and media manifest
create table if not exists public.site_store (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (Server routes use SUPABASE_SERVICE_ROLE_KEY cleanly)
alter table public.site_store enable row level security;

drop policy if exists "Service role full access" on public.site_store;
create policy "Service role full access"
  on public.site_store
  for all
  to service_role
  using (true)
  with check (true);

-- 2. Public Storage Bucket for uploaded photos/MP4 files
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;
