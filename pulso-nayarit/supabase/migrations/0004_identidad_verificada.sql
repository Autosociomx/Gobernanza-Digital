-- ============================================================
-- Identidad verificada: una cuenta confirmada = un voto
--
-- Antes la huella (device_hash) la mandaba el navegador: bastaba
-- inventar huellas para votar sin límite. Ahora la identidad la
-- pone Supabase Auth (auth.uid()) y el cliente no manda ninguna.
-- Las sesiones anónimas no cuentan: se crean sin comprobar nada.
-- ============================================================

-- Quién participó, SIN qué votó ni a qué hora. Se guarda aparte del
-- voto para que ninguna tabla relacione a una persona con su opción.
create table public.pulso_participaciones (
  poll_id uuid not null references public.pulso_polls(id),
  user_id uuid not null,
  primary key (poll_id, user_id)              -- la 2ª participación falla en la BD
);

alter table public.pulso_participaciones enable row level security;
-- Sin políticas: solo la RPC (security definer) escribe aquí.
revoke all on public.pulso_participaciones from anon, authenticated;

create trigger pulso_participaciones_immutable
  before update or delete on public.pulso_participaciones
  for each row execute function public.pulso_block_mutation();

-- La boleta anterior desaparece: aceptaba huellas fabricadas.
drop function public.pulso_cast_vote(uuid, text, text, text);

create function public.pulso_cast_vote(
  p_poll_id uuid,
  p_choice  text,
  p_cp      text
)
returns bigint
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_uid  uuid := auth.uid();
  v_poll public.pulso_polls;
  v_seq  bigint;
begin
  if v_uid is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'debes verificar tu correo para votar';
  end if;

  select * into v_poll from public.pulso_polls where id = p_poll_id;
  if not found then
    raise exception 'consulta inexistente';
  end if;
  if v_poll.status <> 'open' then
    raise exception 'la consulta no está abierta';
  end if;
  if (v_poll.options ? p_choice) is not true then
    raise exception 'opción inválida';
  end if;

  begin
    insert into public.pulso_participaciones (poll_id, user_id) values (p_poll_id, v_uid);
  exception when unique_violation then
    raise exception 'esta cuenta ya emitió su voto en esta consulta';
  end;

  -- Identificador al azar: no se deriva de la cuenta, así que ni quien
  -- administra la base puede recalcularlo para saber qué votó alguien.
  insert into public.pulso_votes (poll_id, device_hash, choice, cp)
  values (p_poll_id, encode(gen_random_bytes(32), 'hex'), p_choice, p_cp);

  select max(seq) into v_seq from public.pulso_ledger;
  return v_seq;
end
$$;

revoke execute on function public.pulso_cast_vote(uuid, text, text) from public, anon;
grant execute on function public.pulso_cast_vote(uuid, text, text) to authenticated;
