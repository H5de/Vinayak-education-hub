-- Rollback ONLY the optional Audit & CAPA module. This permanently deletes its records.
drop table if exists public.capa_actions;
drop table if exists public.audit_records;
