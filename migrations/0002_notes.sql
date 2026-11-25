create table if not exists notes (
  id text primary key,
  user_id text not null,
  title text not null,
  body text not null default '',
  image text,
  created_at timestamptz not null default now()
);

create index if not exists notes_user_id_idx on notes (user_id, created_at desc);
