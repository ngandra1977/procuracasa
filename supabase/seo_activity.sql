-- Optional editorial fields. Existing listing URLs and contact data stay unchanged.
alter table public.properties add column if not exists seo_title varchar(100);
alter table public.properties add column if not exists zone_slug text;

update public.properties p set seo_title=coalesce(p.seo_title,x.title), zone_slug=coalesce(p.zone_slug,x.zone)
from (values
('190188ed-9931-407d-bbf3-41a84b322a26','azurara','Penthouse T2 com terraço e vista mar em Azurara, Vila do Conde'),
('af4ae5eb-bfe7-46c7-bd95-070d4ef7af8b','aver-o-mar','T2 com box a 200 m da praia em Aver-o-Mar'),
('30cb533a-444d-47b0-a627-a79fd539875f','mindelo','Moradia T4 com piscina aquecida em Mindelo, Vila do Conde'),
('a102c171-c9b2-4f04-ba2a-350d8a38e364','matosinhos','T2 com jardim privativo a 100 m da praia de Matosinhos'),
('388331b1-888b-48fe-a172-2d2f7d3243f5','leca-da-palmeira','T1 com varanda à venda em Leça da Palmeira'),
('4164d98f-611a-4858-b942-b0f8e7287569','leca-da-palmeira','T2 com varanda à venda em Leça da Palmeira')
) as x(id,zone,title) where p.id=x.id::uuid;

create table if not exists public.site_activity (
 day date not null, page text not null,
 action text not null check (action in ('view','whatsapp','phone','share','copy','form')),
 total bigint not null default 1, primary key(day,page,action)
);
alter table public.site_activity enable row level security;
revoke all on public.site_activity from public, anon, authenticated;
grant select,insert,update on public.site_activity to service_role;

create or replace function public.record_activity(page_key text, event_name text)
returns void language plpgsql security invoker set search_path='' as $$
begin
 if page_key not in ('home','other','leca-da-palmeira','matosinhos','vila-do-conde','mindelo','azurara','aver-o-mar')
 and not exists(select 1 from public.properties where id::text=page_key and status<>'rascunho') then return; end if;
 insert into public.site_activity(day,page,action)
 values ((now() at time zone 'Europe/Lisbon')::date,page_key,event_name)
 on conflict (day,page,action) do update set total=public.site_activity.total+1;
end;
$$;
create or replace function public.activity_summary()
returns table(page text,action text,total bigint) language sql stable security invoker set search_path='' as $$
 select a.page,a.action,sum(a.total)::bigint from public.site_activity a
 where a.day >= (now() at time zone 'Europe/Lisbon')::date - 27 group by a.page,a.action;
$$;
revoke execute on function public.record_activity(text,text), public.activity_summary() from public,anon,authenticated;
grant execute on function public.record_activity(text,text), public.activity_summary() to service_role;
