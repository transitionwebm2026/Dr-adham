-- Run this alone in Supabase -> SQL Editor if the site / dashboard shows "permission denied for table ...".
-- (It is also included at the end of the RLS section in schema.sql.)
grant usage on schema public to anon, authenticated, service_role;

grant select on public.site_settings, public.page_heroes, public.home_sections, public.about_content,
  public.service_categories, public.services, public.treatment_selection_steps, public.reviews,
  public.videos, public.articles, public.faqs, public.before_after to anon, authenticated;

grant insert, update, delete on public.site_settings, public.page_heroes, public.home_sections, public.about_content,
  public.service_categories, public.services, public.treatment_selection_steps, public.reviews,
  public.videos, public.articles, public.faqs, public.before_after to authenticated;

grant select on public.admin_users to authenticated;
grant all on all tables in schema public to service_role;

-- make the doctor an admin (safe to repeat)
select public.grant_admin('Dr.Adham.web@hotmail.com');
