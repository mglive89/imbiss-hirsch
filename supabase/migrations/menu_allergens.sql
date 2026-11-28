-- Allergene und Zusatzstoffe pro Gericht (Kürzel siehe shared/allergens.js)
alter table public.menu_items add column if not exists allergens text[];
alter table public.menu_items add column if not exists additives text[];
