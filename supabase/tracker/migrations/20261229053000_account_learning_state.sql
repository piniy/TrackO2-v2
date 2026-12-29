-- Tracker project only. Each account owns one versioned row per saved item.
create table public.learning_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  item text not null check (item ~ '^tracko2:[a-z0-9-]+:v1(:dc-explorer)?$' and length(item) <= 96),
  value text not null check (octet_length(value) <= 2097152),
  revision integer not null default 1 check (revision > 0),
  primary key (user_id, item)
);
alter table public.learning_state enable row level security;
revoke all on public.learning_state from public, anon, authenticated;
grant select, insert, update(value, revision) on public.learning_state to authenticated;
create policy own_read on public.learning_state for select to authenticated using ((select auth.uid()) = user_id);
create policy own_insert on public.learning_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy own_update on public.learning_state for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
