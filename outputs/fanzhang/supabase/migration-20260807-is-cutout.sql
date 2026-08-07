-- 已有项目执行此迁移（新增 is_cutout 字段）
alter table public.meals
  add column if not exists is_cutout boolean not null default false;
