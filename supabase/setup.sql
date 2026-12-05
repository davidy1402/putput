-- PutPut: one table, locked down so every signed-in user can only touch their own rows.
-- Run once in Supabase -> SQL Editor. Safe to re-run.

create table if not exists public.bm_records (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  ts bigint not null,
  duration bigint,
  bristol int,
  amount text, color text, smell text, feel text,
  symptoms jsonb, mood text, place text, note text,
  updated_at bigint not null default (extract(epoch from now())*1000)::bigint
);

create index if not exists bm_records_user_ts_idx on public.bm_records (user_id, ts desc);

alter table public.bm_records enable row level security;
alter table public.bm_records force row level security;

-- Remove any older, looser policies first.
do $$
declare p record;
begin
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'bm_records' loop
    execute format('drop policy %I on public.bm_records', p.policyname);
  end loop;
end $$;

-- Signed-in users only, own rows only.
create policy "own rows: select" on public.bm_records for select to authenticated using (auth.uid() = user_id);
create policy "own rows: insert" on public.bm_records for insert to authenticated with check (auth.uid() = user_id);
create policy "own rows: update" on public.bm_records for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own rows: delete" on public.bm_records for delete to authenticated using (auth.uid() = user_id);

-- Anonymous (not signed-in) visitors get nothing.
revoke all on public.bm_records from anon;
grant select, insert, update, delete on public.bm_records to authenticated;
