-- Médiator : classement mondial. À coller en une fois dans Supabase > SQL Editor > Run.
create table if not exists mediator_joueurs (
  id uuid primary key, secret bytea not null, pseudo text not null check (char_length(pseudo) between 1 and 16),
  pays text check (pays ~ '^[A-Z]{2}$'), elo int not null default 900, n int not null default 0, maj timestamptz not null default now());
create table if not exists mediator_parties (
  id bigint generated always as identity primary key, joueur uuid not null references mediator_joueurs on delete cascade,
  graine bigint not null, cible int not null, diff int not null check (diff between 100 and 3000), score int not null check (score between 0 and 100),
  jour date, palier int check (palier between 0 and 2), le timestamptz not null default now());
create index if not exists mediator_i1 on mediator_joueurs (elo desc) where n >= 5;
create index if not exists mediator_i2 on mediator_parties (jour, palier, score desc);
-- Personne n'accède aux tables en direct : tout passe par les fonctions ci-dessous.
alter table mediator_joueurs enable row level security;
alter table mediator_parties enable row level security;

create or replace function mediator_inscrire(p_id uuid, p_secret text, p_pseudo text, p_pays text) returns void
language plpgsql security definer set search_path = public as $$
begin
  insert into mediator_joueurs (id, secret, pseudo, pays) values (p_id, sha256(convert_to(p_secret, 'UTF8')), left(trim(p_pseudo), 16), nullif(p_pays, ''))
  on conflict (id) do update set pseudo = excluded.pseudo, pays = excluded.pays where mediator_joueurs.secret = excluded.secret;
end $$;

-- Enregistre une partie. Le niveau est calculé ici, pas dans le navigateur.
create or replace function mediator_jouer(p_id uuid, p_secret text, p_graine bigint, p_cible int, p_diff int, p_score int, p_jour date, p_palier int) returns int
language plpgsql security definer set search_path = public as $$
declare j mediator_joueurs; k numeric; s numeric; e int;
begin
  select * into j from mediator_joueurs where id = p_id and secret = sha256(convert_to(p_secret, 'UTF8')) for update;
  if not found then raise exception 'joueur inconnu'; end if;
  if exists (select 1 from mediator_parties where joueur = p_id and le > now() - interval '6 seconds') then raise exception 'trop rapide'; end if;
  if p_jour is not null and p_jour not between current_date - 1 and current_date + 1 then raise exception 'mauvais jour'; end if;
  insert into mediator_parties (joueur, graine, cible, diff, score, jour, palier) values (p_id, p_graine, p_cible, p_diff, p_score, p_jour, p_palier);
  if p_jour is not null then return j.elo; end if;
  k := case when j.n < 5 then (array[620, 460, 340, 240, 170])[j.n + 1] when j.n < 30 then 44 else 26 end;
  s := greatest(0, least(1, (p_score - 35) / 60.0));
  e := greatest(100, round(j.elo + k * (s - 1 / (1 + power(10::numeric, (p_diff - j.elo) / 400.0)))));
  update mediator_joueurs set elo = e, n = n + 1, maj = now() where id = p_id;
  return e;
end $$;

create or replace function mediator_classement(p_id uuid, p_pays text) returns table (place bigint, pseudo text, pays text, elo int, moi boolean, total bigint)
language sql stable security definer set search_path = public as $$
  with c as (select rank() over (order by j.elo desc) as place, j.pseudo, j.pays, j.elo, j.id = p_id as moi, count(*) over () as total
             from mediator_joueurs j where j.n >= 5 and (coalesce(p_pays, '') = '' or j.pays = p_pays))
  select c.place, c.pseudo, c.pays, c.elo, coalesce(c.moi, false), c.total from c where c.place <= 50 or c.moi order by c.place limit 60 $$;

create or replace function mediator_jour(p_id uuid, p_jour date, p_palier int) returns table (place bigint, pseudo text, pays text, score int, moi boolean, total bigint)
language sql stable security definer set search_path = public as $$
  with m as (select p.joueur, max(p.score) as score from mediator_parties p where p.jour = p_jour and p.palier = p_palier group by p.joueur),
       c as (select rank() over (order by m.score desc) as place, j.pseudo, j.pays, m.score, j.id = p_id as moi, count(*) over () as total from m join mediator_joueurs j on j.id = m.joueur)
  select c.place, c.pseudo, c.pays, c.score, coalesce(c.moi, false), c.total from c where c.place <= 50 or c.moi order by c.place limit 60 $$;

grant execute on function mediator_inscrire, mediator_jouer, mediator_classement, mediator_jour to anon, authenticated;
