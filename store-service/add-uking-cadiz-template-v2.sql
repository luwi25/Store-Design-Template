-- Penny Hinigaran and all current stores, including the pending Felcon Version 2 templates.
-- Deploy store-service/index.ts to quick-handler and set PENNY_HINIGARAN_PASSWORD when publishing.
-- Run this whole file once in the project's Supabase SQL Editor as postgres.
-- Additive, rerunnable setup. Does not touch product data or sales automation.
begin;
create schema if not exists store_monitor;
revoke all on schema store_monitor from public, anon, authenticated;

create table if not exists store_monitor.sessions (
 token_hash text primary key check(token_hash ~ '^[a-f0-9]{64}$'),
 store text not null check(store in ('home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato','all')),
 expires timestamptz not null
);
create table if not exists store_monitor.login_limits (
 key text primary key, attempts integer not null, until_time timestamptz not null
);
create table if not exists store_monitor.activity (
 seq bigint generated always as identity primary key,
 id text not null unique, store text not null,
 action text not null, template_id text not null default '',
 template_name text not null default '', details jsonb not null default '{}',
 created_at timestamptz not null default now()
);
create index if not exists activity_store_seq on store_monitor.activity(store,seq desc);
create table if not exists store_monitor.print_requests (
 seq bigint generated always as identity primary key,
 id text not null unique, store text not null check(store in ('home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato')),
 template_id text not null, template_name text not null,
 note text not null default '', preview text not null,
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 comment text not null default '', created_at timestamptz not null default now(),
 decided_at timestamptz
);
-- Update existing installations as well as fresh schemas.
alter table store_monitor.sessions drop constraint if exists sessions_store_check;
alter table store_monitor.sessions add constraint sessions_store_check check(store in ('home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato','all'));
alter table store_monitor.print_requests drop constraint if exists print_requests_store_check;
alter table store_monitor.print_requests add constraint print_requests_store_check check(store in ('home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato'));

create unique index if not exists one_pending_request on store_monitor.print_requests(store,template_id) where status='pending';
create index if not exists requests_store_template_seq on store_monitor.print_requests(store,template_id,seq desc);
alter table store_monitor.sessions enable row level security;
alter table store_monitor.login_limits enable row level security;
alter table store_monitor.activity enable row level security;
alter table store_monitor.print_requests enable row level security;
revoke all on all tables in schema store_monitor from public, anon, authenticated;
revoke all on all sequences in schema store_monitor from public, anon, authenticated;

-- Only the Edge Function's service role may execute this function.
-- Store role comes from a hashed session; client-provided roles are never trusted.
create or replace function public.store_monitor_api(p_action text, p_token_hash text default '', p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
 v_store text; v_owner text; v_tid text := coalesce(p_data->>'templateId','');
 v_name text := coalesce(p_data->>'templateName',''); v_id text := p_data->>'id';
 v_row store_monitor.print_requests%rowtype;
 v_rows jsonb; v_last jsonb; v_count integer; v_attempts integer;
 v_status text; v_comment text; v_details jsonb := '{}'; v_change jsonb;
 v_from timestamptz; v_to timestamptz; v_before bigint; v_ip text; v_network jsonb;
begin
 if jsonb_typeof(p_data) is distinct from 'object' then
  return jsonb_build_object('error','Invalid request.','status',400);
 end if;
 -- Network metadata is supplied by the Edge Function for this request.
 -- Invalid/missing metadata must never block the action.
 v_ip:=null;
 if length(coalesce(p_data->>'ipAddress','')) between 2 and 45
    and position('/' in (p_data->>'ipAddress'))=0 then
  begin
   v_ip:=host((p_data->>'ipAddress')::inet);
  exception when invalid_text_representation then v_ip:=null;
  end;
 end if;
 v_network:=jsonb_strip_nulls(jsonb_build_object(
  'ipAddress',v_ip,
  'ipSource',case when v_ip is not null and p_data->>'ipSource' in ('cf-connecting-ip','x-forwarded-for') then p_data->>'ipSource' else null end
 ));
 -- These two actions are called only by the Edge Function, before session auth.
 if p_action='login_limit' then
  delete from store_monitor.login_limits where until_time < now();
  insert into store_monitor.login_limits(key,attempts,until_time)
   values(p_data->>'key',1,now()+interval '15 minutes')
   on conflict(key) do update set attempts=store_monitor.login_limits.attempts+1
   returning attempts into v_attempts;
  return jsonb_build_object('allowed',v_attempts<=12);
 elsif p_action='session_create' then
  v_store:=p_data->>'store';
  if v_store is null or v_store not in ('home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato','all') then
   return jsonb_build_object('error','Invalid store.','status',400);
  end if;
  delete from store_monitor.sessions where expires<=now();
  insert into store_monitor.sessions(token_hash,store,expires) values(p_token_hash,v_store,now()+interval '8 hours');
  insert into store_monitor.activity(id,store,action,details)
   values(gen_random_uuid()::text,v_store,'sign_in',v_network);
  return jsonb_build_object('store',v_store);
 end if;
 select store into v_store from store_monitor.sessions where token_hash=p_token_hash and expires>now();
 if v_store is null then return jsonb_build_object('error','Your session expired. Please sign in again.','status',401); end if;
 if p_action='session' then return jsonb_build_object('store',v_store); end if;
 if p_action='logout' then delete from store_monitor.sessions where token_hash=p_token_hash; return '{"ok":true}'; end if;

 if v_tid<>'' then
  v_owner:=case when v_tid in ('home-everyday','home-back','home-collection','home-collection-front','home-v2-front','home-v2-back') then 'home-express'
   when v_tid in ('alkeia-tayud-v2-front','alkeia-tayud-v2-back','alkeia-tayud-front','alkeia-tayud-back') then 'alkeia-tayud'
   when v_tid in ('home-express-tisa-v2-front','home-express-tisa-v2-back') then 'home-express-tisa'
   when v_tid in ('ubest-opon-v2-front','ubest-opon-v2-back') then 'ubest-opon'
   when v_tid in ('weldon-babag-v2-front','weldon-babag-v2-back') then 'weldon-babag'
   when v_tid in ('alkeia-carmen-v2-front','alkeia-carmen-v2-back') then 'alkeia-carmen'
   when v_tid in ('unico-pinamungajan-v2-front','unico-pinamungajan-v2-back') then 'unico-pinamungajan'
   when v_tid in ('ubest-danao-v2-front','ubest-danao-v2-back') then 'ubest-danao'
   when v_tid in ('unico-balamban-v2-front','unico-balamban-v2-back') then 'unico-balamban'
   when v_tid in ('kazumi-opon-v2-front','kazumi-opon-v2-back') then 'kazumi-opon'
   when v_tid in ('kazumi-linao-v2-back','kazumi-linao-v2-front','kazumi-linao-front','kazumi-linao-back') then 'kazumi-linao'
   when v_tid in ('oneplus-pardo-v2-back','oneplus-pardo-v2-front','oneplus-pardo-front','oneplus-pardo-back') then 'oneplus-pardo'
   when v_tid in ('weldon-carcar-v2-front','weldon-carcar-v2-back','weldon-carcar-front','weldon-carcar-back') then 'weldon-carcar'
   when v_tid in ('mandarin-dalaguete-front','mandarin-dalaguete-back') then 'mandarin-dalaguete'
   when v_tid in ('mandarin-catmon-v2-front','mandarin-catmon-v2-back','mandarin-catmon-front','mandarin-catmon-back') then 'mandarin-catmon'
   when v_tid in ('weldon-bogo-v2-front','weldon-bogo-v2-back') then 'weldon-bogo'
 when v_tid in ('alkeia-balamban-v2-front','alkeia-balamban-v2-back') then 'alkeia-balamban'
 when v_tid in ('wester-talibon-v2-front','wester-talibon-v2-back') then 'wester-talibon'
 when v_tid in ('wilstar-compostela-v2-front','wilstar-compostela-v2-back') then 'wilstar-compostela'
 when v_tid in ('kazumi-dauis-v2-front','kazumi-dauis-v2-back') then 'kazumi-dauis'
 when v_tid in ('molly-guindulman-v2-front','molly-guindulman-v2-back') then 'molly-guindulman'
 when v_tid in ('amikka-calape-v2-front','amikka-calape-v2-back') then 'amikka-calape'
 when v_tid in ('kazumi-talibon-v2-front','kazumi-talibon-v2-back') then 'kazumi-talibon'
 when v_tid in ('molly-carmen-v2-front','molly-carmen-v2-back') then 'molly-carmen'
 when v_tid in ('molly-loon-v2-front','molly-loon-v2-back') then 'molly-loon'
 when v_tid in ('molly-ubay-v2-front','molly-ubay-v2-back') then 'molly-ubay'
 when v_tid in ('oneplus-clarin-v2-front','oneplus-clarin-v2-back') then 'oneplus-clarin'
 when v_tid in ('oneplus-getafe-v2-front','oneplus-getafe-v2-back') then 'oneplus-getafe'
 when v_tid in ('wester-panglao-v2-front','wester-panglao-v2-back') then 'wester-panglao'
 when v_tid in ('weldon-ubay-v2-front','weldon-ubay-v2-back') then 'weldon-ubay'
 when v_tid in ('yume-silay-v2-front','yume-silay-v2-back') then 'yume-silay'
 when v_tid in ('penny-hinigaran-v2-front','penny-hinigaran-v2-back') then 'penny-hinigaran'
 when v_tid in ('dyson-basay-v2-front','dyson-basay-v2-back') then 'dyson-basay'
 when v_tid in ('dyson-bayawan-v2-front','dyson-bayawan-v2-back') then 'dyson-bayawan'
 when v_tid in ('aston-cadiz-v2-front','aston-cadiz-v2-back') then 'aston-cadiz'
 when v_tid in ('dyson-himamaylan-v2-front','dyson-himamaylan-v2-back') then 'dyson-himamaylan'
 when v_tid in ('kingco-guihulngan-v2-front','kingco-guihulngan-v2-back') then 'kingco-guihulngan'
 when v_tid in ('kingco-santa-catalina-v2-front','kingco-santa-catalina-v2-back') then 'kingco-santa-catalina'
 when v_tid in ('dyson-kabankalan-v2-front','dyson-kabankalan-v2-back') then 'dyson-kabankalan'
 when v_tid in ('hanson-cadiz-v2-front','hanson-cadiz-v2-back') then 'hanson-cadiz'
 when v_tid in ('kingco-kabankalan-v2-front','kingco-kabankalan-v2-back') then 'kingco-kabankalan'
 when v_tid in ('uking-cadiz-v2-front','uking-cadiz-v2-back') then 'uking-cadiz'
 when v_tid in ('amikka-bien-unido-v2-front','amikka-bien-unido-v2-back') then 'amikka-bien-unido'
 when v_tid in ('wester-inabanga-v2-front','wester-inabanga-v2-back') then 'wester-inabanga'
 when v_tid in ('atomi-lutopan-v2-front','atomi-lutopan-v2-back') then 'atomi-lutopan'
   when v_tid in ('alpha-dumanjug-v2-front','alpha-dumanjug-v2-back') then 'alpha-dumanjug'
   when v_tid in ('sheldon-pinamungajan-v2-front','sheldon-pinamungajan-v2-back','sheldon-pinamungajan-front','sheldon-pinamungajan-back') then 'sheldon-pinamungajan'
   when v_tid in ('bestco-tuburan-v2-back','bestco-tuburan-v2-front','bestco-tuburan-front','bestco-tuburan-back') then 'bestco-tuburan'
   when v_tid in ('ginsey-sibonga-v2-front','ginsey-sibonga-v2-back','ginsey-sibonga-front','ginsey-sibonga-back') then 'ginsey-sibonga'
   when v_tid in ('unico-talisay-v2-front','unico-talisay-v2-back','unico-talisay-front','unico-talisay-back') then 'unico-talisay'
   when v_tid in ('welmart-inayawan-v2-back','welmart-inayawan-v2-front','welmart-inayawan-front','welmart-inayawan-back') then 'welmart-inayawan'
   when v_tid in ('ginsey-oslob-v2-back','ginsey-oslob-v2-front','ginsey-oslob-front','ginsey-oslob-back') then 'ginsey-oslob'
   when v_tid in ('felcon-bato-v2-back','felcon-bato-v2-front','felcon-bato-back','felcon-bato-front') then 'felcon-bato'
   when v_tid in ('alkeia-talamban-front','alkeia-talamban-back','alkeia-talamban-v2-back','alkeia-talamban-v2-front') then 'alkeia-talamban'
   when v_tid in ('peso-v2-back','peso-v2-front','peso-plus','peso-back','peso-collection-front','peso-collection-back') then 'pesoplus' else null end;
  if v_owner is null or (v_store<>'all' and v_owner<>v_store) then
   return jsonb_build_object('error','This template is not available for your store.','status',403);
  end if;
 end if;
 if p_action in ('event','request_create') and (v_tid='' or length(v_name)>160) then
  return jsonb_build_object('error','Invalid template.','status',400);
 end if;
 if p_action in ('event','request_create','request_get','decision','print') and
  (v_id is null or v_id !~ '^[a-zA-Z0-9_-]{8,80}$') then
  return jsonb_build_object('error','Invalid request identifier.','status',400);
 end if;

 if p_action='event' then
  v_status:=p_data->>'action';
  if v_status is null or v_status not in ('template_opened','product_edited','print_initiated') or (v_status='print_initiated' and v_store<>'all') then
   return jsonb_build_object('error','Invalid activity action.','status',400);
  end if;
  if v_status='product_edited' then
   if length(coalesce(p_data->>'productName',''))>160 or jsonb_typeof(p_data->'changes') is distinct from 'array' then
    return jsonb_build_object('error','Invalid product changes.','status',400);
   end if;
   if jsonb_array_length(p_data->'changes') not between 1 and 8 then return jsonb_build_object('error','Invalid changes.','status',400); end if;
   v_details:=jsonb_build_object('product',p_data->>'productName','changes','[]'::jsonb);
   for v_change in select value from jsonb_array_elements(p_data->'changes') loop
    if coalesce(v_change->>'field','') not in ('name','price','image','discount','textSizes','product') or
       length(coalesce(v_change->>'before',''))>500 or length(coalesce(v_change->>'after',''))>500 then
     return jsonb_build_object('error','Invalid changed field.','status',400);
    end if;
    v_details:=jsonb_set(v_details,'{changes}',(v_details->'changes')||jsonb_build_array(jsonb_build_object('field',v_change->>'field','before',v_change->>'before','after',v_change->>'after')));
   end loop;
  end if;
  insert into store_monitor.activity(id,store,action,template_id,template_name,details)
   values(v_store||':'||v_id,v_store,v_status,v_tid,v_name,v_details||v_network) on conflict(id) do nothing;
  return '{"ok":true}';
 elsif p_action='request_create' then
  if v_store='all' then return jsonb_build_object('error','Store accounts submit print requests.','status',400); end if;
  if length(coalesce(p_data->>'note',''))>1000 or p_data->>'preview' is null or
   length(p_data->>'preview')>750000 or p_data->>'preview' !~ '^data:image/jpeg;base64,/9j/[A-Za-z0-9+/=]+$' then
   return jsonb_build_object('error','A JPEG preview under 750 KB and a note under 1,000 characters are required.','status',400);
  end if;
  -- Serialize create/decision/print for a store/template, including retries.
  perform pg_advisory_xact_lock(hashtextextended(v_store||':'||v_tid,0));
  select * into v_row from store_monitor.print_requests where id=v_id;
  if found then
   if v_row.store<>v_store or v_row.template_id<>v_tid then return jsonb_build_object('error','Request identifier already used.','status',409); end if;
  else
   select * into v_row from store_monitor.print_requests where store=v_store and template_id=v_tid and status='pending';
   if not found then
    insert into store_monitor.print_requests(id,store,template_id,template_name,note,preview)
     values(v_id,v_store,v_tid,v_name,coalesce(p_data->>'note',''),p_data->>'preview') returning * into v_row;
    insert into store_monitor.activity(id,store,action,template_id,template_name,details)
     values(v_id||'-submitted',v_store,'print_requested',v_tid,v_name,v_network);
   end if;
  end if;
  return jsonb_build_object('id',v_row.id,'status',v_row.status,'created_at',v_row.created_at);
 elsif p_action='requests' then
  select coalesce(jsonb_agg(to_jsonb(r)-'preview'-'seq' order by r.seq desc),'[]') into v_rows from (
   select *,case when status='approved' then decided_at+interval '24 hours' else null end as expires_at,
    (status='approved' and decided_at is not null and decided_at+interval '24 hours'>clock_timestamp()) as can_print
    from store_monitor.print_requests
    where (v_store='all' or store=v_store)
    and (coalesce(p_data->>'store','')='' or store=p_data->>'store')
    and (v_tid='' or template_id=v_tid)
    and (coalesce(p_data->>'status','')='' or status=p_data->>'status')
    order by seq desc limit 100
  ) r;
  return jsonb_build_object('requests',v_rows);
 elsif p_action in ('request_get','decision','print') then
  select * into v_row from store_monitor.print_requests where id=v_id;
  if not found then return jsonb_build_object('error','Request not found.','status',404); end if;
  if v_store<>'all' and v_row.store<>v_store then return jsonb_build_object('error','This request belongs to another store.','status',403); end if;
  if p_action='request_get' then return (to_jsonb(v_row)-'seq')||jsonb_build_object(
   'expires_at',case when v_row.status='approved' then v_row.decided_at+interval '24 hours' else null end,
   'can_print',v_row.status='approved' and v_row.decided_at is not null and v_row.decided_at+interval '24 hours'>clock_timestamp()); end if;
  perform pg_advisory_xact_lock(hashtextextended(v_row.store||':'||v_row.template_id,0));
  select * into v_row from store_monitor.print_requests where id=v_id for update;
  if p_action='decision' then
   if v_store<>'all' then return jsonb_build_object('error','Admin access is required.','status',403); end if;
   v_status:=p_data->>'status'; v_comment:=coalesce(p_data->>'comment','');
   if v_status is null or v_status not in ('approved','rejected') or length(v_comment)>1000 then
    return jsonb_build_object('error','Choose Approve or Reject and use a comment under 1,000 characters.','status',400);
   end if;
   if v_row.status<>'pending' then
    if v_row.status=v_status and v_row.comment=v_comment then return '{"ok":true}'; end if;
    return jsonb_build_object('error','Another admin already decided this request. Refresh the list.','status',409);
   end if;
   update store_monitor.print_requests set status=v_status,comment=v_comment,decided_at=now() where id=v_id;
   insert into store_monitor.activity(id,store,action,template_id,template_name,details)
    values(v_id||'-decision','all',v_status,v_row.template_id,v_row.template_name,jsonb_build_object('store',v_row.store,'comment',v_comment)||v_network);
  else
   if v_row.status='approved' and (v_row.decided_at is null or v_row.decided_at+interval '24 hours'<=clock_timestamp()) then
    return jsonb_build_object('error','Approval expired. Send a new print request to admin.','status',403);
   end if;
   if v_store='all' or v_row.status<>'approved' or exists(
    select 1 from store_monitor.print_requests where store=v_store and template_id=v_row.template_id and seq>v_row.seq
   ) then return jsonb_build_object('error','Admin approval is required before printing.','status',403); end if;
   if coalesce(p_data->>'eventId','') !~ '^[a-zA-Z0-9_-]{8,80}$' then return jsonb_build_object('error','Invalid print event.','status',400); end if;
   insert into store_monitor.activity(id,store,action,template_id,template_name,details)
    values(v_store||':'||(p_data->>'eventId'),v_store,'print_initiated',v_row.template_id,v_row.template_name,jsonb_build_object('requestId',v_id)||v_network) on conflict(id) do nothing;
  end if;
  return '{"ok":true}';
 elsif p_action='activity' then
  if v_store<>'all' then return jsonb_build_object('error','Admin access is required.','status',403); end if;
  if coalesce(p_data->>'from','')<>'' then v_from:=((p_data->>'from')::date)::timestamp at time zone 'Asia/Manila'; end if;
  if coalesce(p_data->>'to','')<>'' then v_to:=(((p_data->>'to')::date)+1)::timestamp at time zone 'Asia/Manila'; end if;
  if coalesce(p_data->>'before','')<>'' then v_before:=(p_data->>'before')::bigint; end if;
  select coalesce(jsonb_agg((to_jsonb(a)-'seq')||jsonb_build_object('cursor',a.seq) order by a.seq desc),'[]'),count(*)
   into v_rows,v_count from (
    select * from store_monitor.activity where
     ((coalesce(p_data->>'store','')='' and store in ('home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato'))
      or (coalesce(p_data->>'store','')<>'' and (store=p_data->>'store' or details->>'store'=p_data->>'store')))
     and (coalesce(p_data->>'action','')='' or action=p_data->>'action')
     and (v_tid='' or template_id=v_tid) and (v_from is null or created_at>=v_from)
     and (v_to is null or created_at<v_to) and (v_before is null or seq<v_before)
     order by seq desc limit 100
   ) a;
  select coalesce(jsonb_agg(to_jsonb(a)),'[]') into v_last from (
   select store,max(created_at) as last_active from store_monitor.activity group by store
  ) a;
  return jsonb_build_object('events',v_rows,'lastActive',v_last,'next',case when v_count=100 then v_rows->99->'cursor' else null end);
 end if;
 return jsonb_build_object('error','Endpoint not found.','status',404);
exception when invalid_text_representation or datetime_field_overflow or invalid_datetime_format or numeric_value_out_of_range then
 return jsonb_build_object('error','Invalid filter value.','status',400);
end;
$$;
revoke all on function public.store_monitor_api(text,text,jsonb) from public, anon, authenticated;
grant execute on function public.store_monitor_api(text,text,jsonb) to service_role;
notify pgrst, 'reload schema';
commit;


-- Run after supabase-setup.sql. Additive: leaves print rules and sales sync alone.
begin;
create table if not exists store_monitor.push_subscriptions (
 endpoint text primary key, subscription jsonb not null,
 updated_at timestamptz not null default now()
);
create table if not exists store_monitor.push_claims (
 request_id text primary key references store_monitor.print_requests(id) on delete cascade,
 created_at timestamptz not null default now()
);
-- Existing subscriptions were Admin subscriptions. Bind new enrollments to their authenticated store.
alter table store_monitor.push_subscriptions add column if not exists store text not null default 'all'
 check(store in ('all','home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato'));
alter table store_monitor.push_subscriptions drop constraint if exists push_subscriptions_store_check;
alter table store_monitor.push_subscriptions add constraint push_subscriptions_store_check check(store in ('all','home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato'));
create table if not exists store_monitor.push_approval_claims (
 request_id text primary key references store_monitor.print_requests(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table store_monitor.push_approval_claims enable row level security;
revoke all on store_monitor.push_approval_claims from public,anon,authenticated;
alter table store_monitor.push_subscriptions enable row level security;
alter table store_monitor.push_claims enable row level security;
revoke all on store_monitor.push_subscriptions,store_monitor.push_claims from public,anon,authenticated;

create table if not exists store_monitor.push_print_claims (
 event_id text primary key references store_monitor.activity(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table store_monitor.push_print_claims enable row level security;
revoke all on store_monitor.push_print_claims from public,anon,authenticated;

create or replace function public.store_push_api(p_action text,p_token_hash text default '',p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare v_store text; v_request store_monitor.print_requests%rowtype; v_rows jsonb; v_count integer; v_event store_monitor.activity%rowtype;
begin
 -- Only the service role can call this RPC, including delivery cleanup.
 if p_action='expired' then
  delete from store_monitor.push_subscriptions where endpoint=p_data->>'endpoint' and subscription=p_data->'subscription';
  return '{"ok":true}';
 end if;
 select store into v_store from store_monitor.sessions where token_hash=p_token_hash and expires>now();
 if v_store is null then return jsonb_build_object('error','Please sign in again.','status',401); end if;
 if p_action='claim' then
  select * into v_request from store_monitor.print_requests where id=p_data->>'id' and store=v_store
   and status='pending' and created_at>now()-interval '5 minutes';
  if not found then return '{"subscriptions":[]}'; end if;
  insert into store_monitor.push_claims(request_id) values(v_request.id) on conflict do nothing;
  get diagnostics v_count=row_count;
  if v_count=0 then return '{"subscriptions":[]}'; end if;
  select coalesce(jsonb_agg(subscription),'[]') into v_rows from store_monitor.push_subscriptions
   where store='all' and updated_at>now()-interval '90 days';
  return jsonb_build_object('subscriptions',v_rows,'requestId',v_request.id,'store',v_request.store,'template',v_request.template_name);
 end if;
 if p_action='claim_print' then
  select * into v_event from store_monitor.activity where id=v_store||':'||(p_data->>'eventId')
   and store=v_store and store<>'all' and action='print_initiated'
   and details->>'requestId'=p_data->>'id' and created_at>now()-interval '5 minutes';
  if not found then return '{"subscriptions":[]}'; end if;
  insert into store_monitor.push_print_claims(event_id) values(v_event.id) on conflict do nothing;
  get diagnostics v_count=row_count;
  if v_count=0 then return '{"subscriptions":[]}'; end if;
  select coalesce(jsonb_agg(subscription),'[]') into v_rows from store_monitor.push_subscriptions
   where store='all' and updated_at>now()-interval '90 days';
  return jsonb_build_object('subscriptions',v_rows,'requestId',p_data->>'id','store',v_event.store,
   'template',v_event.template_name,'type','print_initiated','eventId',v_event.id);
 end if;
 if p_action='claim_approval' then
  if v_store<>'all' then return jsonb_build_object('error','Admin access is required.','status',403); end if;
  select * into v_request from store_monitor.print_requests where id=p_data->>'id'
   and status='approved' and decided_at>now()-interval '5 minutes';
  if not found then return '{"subscriptions":[]}'; end if;
  insert into store_monitor.push_approval_claims(request_id) values(v_request.id) on conflict do nothing;
  get diagnostics v_count=row_count;
  if v_count=0 then return '{"subscriptions":[]}'; end if;
  select coalesce(jsonb_agg(subscription),'[]') into v_rows from store_monitor.push_subscriptions
   where store=v_request.store and updated_at>now()-interval '90 days';
  return jsonb_build_object('subscriptions',v_rows,'requestId',v_request.id,'store',v_request.store,
   'template',v_request.template_name,'type','approved');
 end if;
 if p_action='subscribe' then
  if length(coalesce(p_data->>'endpoint','')) not between 10 and 2048 or jsonb_typeof(p_data->'keys') is distinct from 'object' then
   return jsonb_build_object('error','Invalid subscription.','status',400);
  end if;
  -- Serialize enrollment and bound delivery work to 100 notification devices.
  perform pg_advisory_xact_lock(hashtextextended('store-push-enrollment',0));
  delete from store_monitor.push_subscriptions where updated_at<=now()-interval '90 days';
  if (select count(*) from store_monitor.push_subscriptions)>=100 and not exists(select 1 from store_monitor.push_subscriptions where endpoint=p_data->>'endpoint') then
   return jsonb_build_object('error','Notification device limit reached. Disable an unused device first.','status',409);
  end if;
  insert into store_monitor.push_subscriptions(endpoint,subscription,store) values(p_data->>'endpoint',p_data,v_store)
   on conflict(endpoint) do update set subscription=excluded.subscription,store=excluded.store,updated_at=now();
  return '{"ok":true}';
 elsif p_action='unsubscribe' then
  delete from store_monitor.push_subscriptions where endpoint=p_data->>'endpoint' and store=v_store;
  return '{"ok":true}';
 elsif p_action='status' then
  return jsonb_build_object('enabled',exists(select 1 from store_monitor.push_subscriptions where endpoint=p_data->>'endpoint' and store=v_store and updated_at>now()-interval '90 days'));
 end if;
 return jsonb_build_object('error','Unknown notification action.','status',400);
end;
$$;
revoke all on function public.store_push_api(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.store_push_api(text,text,jsonb) to service_role;
commit;


-- Run after supabase-setup.sql. Notifications and read state are shared per store account.
begin;
create table if not exists store_monitor.notifications (
 seq bigint generated always as identity primary key,
 store text not null, request_id text not null references store_monitor.print_requests(id) on delete cascade,
 kind text not null check(kind in ('requested','approved')),
 template_name text not null, created_at timestamptz not null default now(), read_at timestamptz,
 unique(store,request_id,kind)
);
-- Every print initiation has its own activity ID; request/approval notices remain unique.
alter table store_monitor.notifications drop constraint if exists notifications_kind_check;
alter table store_monitor.notifications add constraint notifications_kind_check check(kind in ('requested','approved','print_initiated'));
alter table store_monitor.notifications add column if not exists event_id text;
alter table store_monitor.notifications add column if not exists source_store text;
alter table store_monitor.notifications drop constraint if exists notifications_store_request_id_kind_key;
create unique index if not exists notifications_request_kind on store_monitor.notifications(store,request_id,kind) where event_id is null;
create unique index if not exists notifications_print_event on store_monitor.notifications(event_id) where event_id is not null;
create index if not exists notifications_store_seq on store_monitor.notifications(store,seq desc);
alter table store_monitor.notifications enable row level security;
revoke all on store_monitor.notifications from public,anon,authenticated;
create or replace function store_monitor.save_print_notification()
returns trigger language plpgsql security definer set search_path='' as $$
begin
 if TG_OP='INSERT' then
  insert into store_monitor.notifications(store,request_id,kind,template_name,created_at)
   values('all',NEW.id,'requested',NEW.template_name,NEW.created_at) on conflict do nothing;
 end if;
 if NEW.status='approved' then
  insert into store_monitor.notifications(store,request_id,kind,template_name,created_at)
   values(NEW.store,NEW.id,'approved',NEW.template_name,coalesce(NEW.decided_at,now())) on conflict do nothing;
 end if;
 return NEW;
end;
$$;
revoke all on function store_monitor.save_print_notification() from public,anon,authenticated;
drop trigger if exists print_notification_saved on store_monitor.print_requests;
create trigger print_notification_saved after insert or update of status on store_monitor.print_requests
 for each row execute function store_monitor.save_print_notification();
-- Preserve existing request history when enabling the inbox. Reruns preserve read state.
insert into store_monitor.notifications(store,request_id,kind,template_name,created_at)
 select 'all',id,'requested',template_name,created_at from store_monitor.print_requests on conflict do nothing;
insert into store_monitor.notifications(store,request_id,kind,template_name,created_at)
 select store,id,'approved',template_name,coalesce(decided_at,created_at) from store_monitor.print_requests
 where status='approved' on conflict do nothing;
create or replace function store_monitor.save_print_initiated_notification()
returns trigger language plpgsql security definer set search_path='' as $$
begin
 if NEW.action='print_initiated' and NEW.store in ('home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga','welmart-inayawan','ginsey-oslob','felcon-bato') then
  insert into store_monitor.notifications(store,request_id,kind,template_name,created_at,event_id,source_store)
   select 'all',r.id,'print_initiated',NEW.template_name,NEW.created_at,NEW.id,NEW.store
   from store_monitor.print_requests r where r.id=NEW.details->>'requestId' and r.store=NEW.store
   on conflict do nothing;
 end if;
 return NEW;
end;
$$;
revoke all on function store_monitor.save_print_initiated_notification() from public,anon,authenticated;
drop trigger if exists print_initiated_notification_saved on store_monitor.activity;
create trigger print_initiated_notification_saved after insert on store_monitor.activity
 for each row execute function store_monitor.save_print_initiated_notification();
create or replace function public.store_inbox_api(p_action text,p_token_hash text default '',p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare actor text; rows jsonb; unread bigint; before_seq bigint; affected integer;
begin
 select store into actor from store_monitor.sessions where token_hash=p_token_hash and expires>now();
 if actor is null then return jsonb_build_object('error','Please sign in again.','status',401); end if;
 if p_action='read' then
  update store_monitor.notifications set read_at=coalesce(read_at,now())
   where store=actor and (seq::text=p_data->>'id' or request_id=p_data->>'requestId');
  get diagnostics affected=row_count;
  if affected=0 then return jsonb_build_object('error','Notification not found.','status',404); end if;
 elsif p_action='read_all' then
  update store_monitor.notifications set read_at=now() where store=actor and read_at is null;
 elsif p_action not in ('list','count') then
  return jsonb_build_object('error','Unknown notification action.','status',400);
 end if;
 select count(*) into unread from store_monitor.notifications where store=actor and read_at is null;
 if p_action<>'list' then return jsonb_build_object('unread',unread); end if;
 if coalesce(p_data->>'before','') ~ '^[0-9]{1,18}$' then before_seq=(p_data->>'before')::bigint; end if;
 select coalesce(jsonb_agg(to_jsonb(n) order by n.seq desc),'[]') into rows from (
  select seq::text as id,seq,request_id,kind,template_name,created_at,read_at,source_store,event_id from store_monitor.notifications
   where store=actor and (before_seq is null or seq<before_seq) order by seq desc limit 50
 ) n;
 return jsonb_build_object('notifications',rows,'unread',unread);
end;
$$;
revoke all on function public.store_inbox_api(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.store_inbox_api(text,text,jsonb) to service_role;
commit;

-- Run after print-24h-and-notifications.sql. Additive: adds the store's IP address
-- (already captured in the activity log for print requests/print-initiated events)
-- to the admin-facing notification inbox and to the data store_push_api hands the
-- Edge Function, so it can also appear in the Lark card. Approvals are unaffected --
-- that notification is store-facing and never carried an IP.
begin;
alter table store_monitor.notifications add column if not exists ip_address text;

create or replace function store_monitor.save_print_notification()
returns trigger language plpgsql security definer set search_path='' as $$
declare v_ip text;
begin
 if TG_OP='INSERT' then
  select details->>'ipAddress' into v_ip from store_monitor.activity where id=NEW.id||'-submitted';
  insert into store_monitor.notifications(store,request_id,kind,template_name,created_at,ip_address)
   values('all',NEW.id,'requested',NEW.template_name,NEW.created_at,v_ip) on conflict do nothing;
 end if;
 if NEW.status='approved' then
  insert into store_monitor.notifications(store,request_id,kind,template_name,created_at)
   values(NEW.store,NEW.id,'approved',NEW.template_name,coalesce(NEW.decided_at,now())) on conflict do nothing;
 end if;
 return NEW;
end;
$$;
revoke all on function store_monitor.save_print_notification() from public,anon,authenticated;

create or replace function store_monitor.save_print_initiated_notification()
returns trigger language plpgsql security definer set search_path='' as $$
begin
 if NEW.action='print_initiated' and NEW.store in ('home-express','home-express-tisa','ubest-opon','ubest-danao','unico-balamban','weldon-babag','alkeia-carmen','unico-pinamungajan','pesoplus','alkeia-talamban','alkeia-tayud','felcon-bato','ginsey-oslob','welmart-inayawan','weldon-bogo','alkeia-balamban','wester-talibon','wilstar-compostela','kazumi-dauis','molly-guindulman','amikka-calape','kazumi-talibon','molly-carmen','molly-loon','molly-ubay','oneplus-clarin','oneplus-getafe','wester-panglao','weldon-ubay','yume-silay','penny-hinigaran','dyson-basay','dyson-bayawan','aston-cadiz','dyson-himamaylan','kingco-guihulngan','kingco-santa-catalina','dyson-kabankalan','hanson-cadiz','kingco-kabankalan','uking-cadiz','amikka-bien-unido','wester-inabanga','atomi-lutopan','alpha-dumanjug','kazumi-opon','kazumi-linao','oneplus-pardo','weldon-carcar','sheldon-pinamungajan','mandarin-catmon','mandarin-dalaguete','bestco-tuburan','unico-talisay','ginsey-sibonga') then
  insert into store_monitor.notifications(store,request_id,kind,template_name,created_at,event_id,source_store,ip_address)
   select 'all',r.id,'print_initiated',NEW.template_name,NEW.created_at,NEW.id,NEW.store,NEW.details->>'ipAddress'
   from store_monitor.print_requests r where r.id=NEW.details->>'requestId' and r.store=NEW.store
   on conflict do nothing;
 end if;
 return NEW;
end;
$$;
revoke all on function store_monitor.save_print_initiated_notification() from public,anon,authenticated;

-- Backfill IP addresses for existing rows from the activity log, best-effort.
update store_monitor.notifications n set ip_address=a.details->>'ipAddress'
 from store_monitor.activity a where n.kind='requested' and n.ip_address is null and a.id=n.request_id||'-submitted';
update store_monitor.notifications n set ip_address=a.details->>'ipAddress'
 from store_monitor.activity a where n.kind='print_initiated' and n.ip_address is null and n.event_id is not null and a.id=n.event_id;

create or replace function public.store_inbox_api(p_action text,p_token_hash text default '',p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare actor text; rows jsonb; unread bigint; before_seq bigint; affected integer;
begin
 select store into actor from store_monitor.sessions where token_hash=p_token_hash and expires>now();
 if actor is null then return jsonb_build_object('error','Please sign in again.','status',401); end if;
 if p_action='read' then
  update store_monitor.notifications set read_at=coalesce(read_at,now())
   where store=actor and (seq::text=p_data->>'id' or request_id=p_data->>'requestId');
  get diagnostics affected=row_count;
  if affected=0 then return jsonb_build_object('error','Notification not found.','status',404); end if;
 elsif p_action='read_all' then
  update store_monitor.notifications set read_at=now() where store=actor and read_at is null;
 elsif p_action not in ('list','count') then
  return jsonb_build_object('error','Unknown notification action.','status',400);
 end if;
 select count(*) into unread from store_monitor.notifications where store=actor and read_at is null;
 if p_action<>'list' then return jsonb_build_object('unread',unread); end if;
 if coalesce(p_data->>'before','') ~ '^[0-9]{1,18}$' then before_seq=(p_data->>'before')::bigint; end if;
 select coalesce(jsonb_agg(to_jsonb(n) order by n.seq desc),'[]') into rows from (
  select seq::text as id,seq,request_id,kind,template_name,created_at,read_at,source_store,event_id,ip_address from store_monitor.notifications
   where store=actor and (before_seq is null or seq<before_seq) order by seq desc limit 50
 ) n;
 return jsonb_build_object('notifications',rows,'unread',unread);
end;
$$;
revoke all on function public.store_inbox_api(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.store_inbox_api(text,text,jsonb) to service_role;

create or replace function public.store_push_api(p_action text,p_token_hash text default '',p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare v_store text; v_request store_monitor.print_requests%rowtype; v_rows jsonb; v_count integer; v_event store_monitor.activity%rowtype; v_ip text;
begin
 -- Only the service role can call this RPC, including delivery cleanup.
 if p_action='expired' then
  delete from store_monitor.push_subscriptions where endpoint=p_data->>'endpoint' and subscription=p_data->'subscription';
  return '{"ok":true}';
 end if;
 select store into v_store from store_monitor.sessions where token_hash=p_token_hash and expires>now();
 if v_store is null then return jsonb_build_object('error','Please sign in again.','status',401); end if;
 if p_action='claim' then
  select * into v_request from store_monitor.print_requests where id=p_data->>'id' and store=v_store
   and status='pending' and created_at>now()-interval '5 minutes';
  if not found then return '{"subscriptions":[]}'; end if;
  insert into store_monitor.push_claims(request_id) values(v_request.id) on conflict do nothing;
  get diagnostics v_count=row_count;
  if v_count=0 then return '{"subscriptions":[]}'; end if;
  select details->>'ipAddress' into v_ip from store_monitor.activity where id=v_request.id||'-submitted';
  select coalesce(jsonb_agg(subscription),'[]') into v_rows from store_monitor.push_subscriptions
   where store='all' and updated_at>now()-interval '90 days';
  return jsonb_build_object('subscriptions',v_rows,'requestId',v_request.id,'store',v_request.store,'template',v_request.template_name,'ipAddress',v_ip);
 end if;
 if p_action='claim_print' then
  select * into v_event from store_monitor.activity where id=v_store||':'||(p_data->>'eventId')
   and store=v_store and store<>'all' and action='print_initiated'
   and details->>'requestId'=p_data->>'id' and created_at>now()-interval '5 minutes';
  if not found then return '{"subscriptions":[]}'; end if;
  insert into store_monitor.push_print_claims(event_id) values(v_event.id) on conflict do nothing;
  get diagnostics v_count=row_count;
  if v_count=0 then return '{"subscriptions":[]}'; end if;
  select coalesce(jsonb_agg(subscription),'[]') into v_rows from store_monitor.push_subscriptions
   where store='all' and updated_at>now()-interval '90 days';
  return jsonb_build_object('subscriptions',v_rows,'requestId',p_data->>'id','store',v_event.store,
   'template',v_event.template_name,'type','print_initiated','eventId',v_event.id,'ipAddress',v_event.details->>'ipAddress');
 end if;
 if p_action='claim_approval' then
  if v_store<>'all' then return jsonb_build_object('error','Admin access is required.','status',403); end if;
  select * into v_request from store_monitor.print_requests where id=p_data->>'id'
   and status='approved' and decided_at>now()-interval '5 minutes';
  if not found then return '{"subscriptions":[]}'; end if;
  insert into store_monitor.push_approval_claims(request_id) values(v_request.id) on conflict do nothing;
  get diagnostics v_count=row_count;
  if v_count=0 then return '{"subscriptions":[]}'; end if;
  select coalesce(jsonb_agg(subscription),'[]') into v_rows from store_monitor.push_subscriptions
   where store=v_request.store and updated_at>now()-interval '90 days';
  return jsonb_build_object('subscriptions',v_rows,'requestId',v_request.id,'store',v_request.store,
   'template',v_request.template_name,'type','approved');
 end if;
 if p_action='subscribe' then
  if length(coalesce(p_data->>'endpoint','')) not between 10 and 2048 or jsonb_typeof(p_data->'keys') is distinct from 'object' then
   return jsonb_build_object('error','Invalid subscription.','status',400);
  end if;
  -- Serialize enrollment and bound delivery work to 100 notification devices.
  perform pg_advisory_xact_lock(hashtextextended('store-push-enrollment',0));
  delete from store_monitor.push_subscriptions where updated_at<=now()-interval '90 days';
  if (select count(*) from store_monitor.push_subscriptions)>=100 and not exists(select 1 from store_monitor.push_subscriptions where endpoint=p_data->>'endpoint') then
   return jsonb_build_object('error','Notification device limit reached. Disable an unused device first.','status',409);
  end if;
  insert into store_monitor.push_subscriptions(endpoint,subscription,store) values(p_data->>'endpoint',p_data,v_store)
   on conflict(endpoint) do update set subscription=excluded.subscription,store=excluded.store,updated_at=now();
  return '{"ok":true}';
 elsif p_action='unsubscribe' then
  delete from store_monitor.push_subscriptions where endpoint=p_data->>'endpoint' and store=v_store;
  return '{"ok":true}';
 elsif p_action='status' then
  return jsonb_build_object('enabled',exists(select 1 from store_monitor.push_subscriptions where endpoint=p_data->>'endpoint' and store=v_store and updated_at>now()-interval '90 days'));
 end if;
 return jsonb_build_object('error','Unknown notification action.','status',400);
end;
$$;
revoke all on function public.store_push_api(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.store_push_api(text,text,jsonb) to service_role;
commit;
