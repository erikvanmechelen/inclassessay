-- Apply this in the Supabase SQL editor after the moon-base Week 1 prompt ships.
-- Existing submissions keep their prompt id. This only updates the stored week number
-- so old Week 1 election essays become Week 2, and so on through Week 10.
-- Do not run this twice.

update public.essays set week_number = 10 where question_id = 'week-9';
update public.essays set week_number = 9 where question_id = 'week-8';
update public.essays set week_number = 8 where question_id = 'week-7';
update public.essays set week_number = 7 where question_id = 'week-6';
update public.essays set week_number = 6 where question_id = 'week-5';
update public.essays set week_number = 5 where question_id = 'week-4';
update public.essays set week_number = 4 where question_id = 'week-3';
update public.essays set week_number = 3 where question_id = 'week-2';
update public.essays set week_number = 2 where question_id = 'week-1';
