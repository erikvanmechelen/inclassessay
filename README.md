# In Class Essay

Human-written questions, human-written essays, and human evaluation. Thinkers practice one essay a week, with an age-band Think-Then-Write Studio, an airship World Map, and a Tinker Repair Shop for paying members.

## Weekly schedule

| Week | Prompt | Categories |
| --- | --- | --- |
| 1 | Explore the prospect of establishing a moon base. As a wrinkle, consider two options: Option 1, there are already inhabitants of the moon. Option 2, there are not already inhabitants. Bonus: explore the same question for establishing a base on Mars. As a wrinkle, look into the future forecasting groups' remote viewing of 3I/ATLAS, which potentially seeded Mars for space aliens. | USO/UAP/UFO and extraterrestrials, Psychic arts, Natural environment |
| 2 | Explore the health of the American election system. | Civics, Current events |
| 3 | What presidential term is Trump currently in? 1st, 2nd, 3rd? | Current events, Civics |
| 4 | What is most important, spiritual, mental, or physical power. | Philosophy, Longevity and health, Psychic arts |
| 5 | Which event in American history is most underrated? (Writer to apply own criteria.) | History, Civics |
| 6 | Consider the advantages and drawbacks of enforcing federal immigration law in Minnesota's sanctuary cities. | Civics, Current events |
| 7 | What was Nikola Tesla's most important contribution? Can include those made during his life or those inventions and thought that have inspired people and technology since his passing. | History, Building, fixing, and mending |
| 8 | Which historic or current teacher of manifestation has provided the best language to make the art and science of manifestation, using thought to create destiny, for the writer/thinker? (Options include but not limited to Neville Goddard, Charles F Haanel, Florence Scovil Shinn, Jesus Christ, clif high.) | Manifestation, Philosophy |
| 9 | Describe the practical steps to regenerative farming for either a backyard low-acreage garden or a low-acreage farm or a mid-acreage farm. | Natural environment, Nutrition |
| 10 | Lay out the thematic differences between treatment approaches to common forms of cancer. For example, compare the modern pharmaceutical approach with a holistic non-pharmaceutical treatment approach. | Longevity and health, Nutrition |

Existing submissions keep their prompt id. The app displays the current week from that id. To update stored `week_number` values in Supabase, run `supabase/migrations/20270101_shift_week_numbers.sql` once in the SQL editor. Do not run it twice.

## Get Started

New thinkers can begin with a ~5-minute onboarding essay:

> Describe a recent goal where you were successful and one where you were less than successful, and compare the preparation of thought, imagination, planning, and implementation.

Submitting it awards the First Flight / First Spark badge, counts toward essays completed, and appears in Admin Review as Get Started / Week 0.

Additional library questions, archive winners, and sample feedback are labeled as samples.

## Local development

```bash
npm install
npm run dev
```

Without Supabase keys, the app runs in **Demo Mode** and stores accounts, essays, handwritten pages, feedback, and newsletter signups in the browser. Create an account with Sign Up, submit an essay, then turn on the **Demo Admin** switch to review it and leave feedback. Turn Demo Admin off to read that feedback as the thinker.

## Connect Supabase (real login and Week 1 upload)

1. Create a free project at [https://supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste the contents of `supabase/schema.sql`, and run it. If the project already ran an earlier schema, run the file again so `review_comment` and `newsletter_subscribers` are added.
3. In **Authentication → Providers**, keep Email enabled. Optional: enable magic links.
4. Copy `.env.example` to `.env.local` and set:
   - `VITE_SUPABASE_URL` — `https://vmkjakhlqrmvhnuhbirv.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` — Project Settings → API → publishable key (`sb_publishable_...`) or legacy `anon` key
   The published Grok Build app reads the same publishable key from the `SUPABASE_ANON_KEY` App Secret.
5. In Supabase **Authentication → URL Configuration**, set the Site URL to `https://in-class-essay-6241.apps.grok.bot` and add that address to Redirect URLs.
6. Restart `npm run dev`, sign up, then submit a Week 1 essay (typed and/or handwritten pages).
7. Promote your account to admin after the first sign-up:

```sql
update public.profiles set role = 'admin' where email = 'YOUR_EMAIL@example.com';
```

Sign out and back in. The **Admin Review** tab appears. From that desk you can read submissions, inspect handwritten pages, crown a weekly winner, write Tinker Repair Shop feedback, and toggle Free / Paying Member until Stripe is wired up.

## Recommendations for login and review

- Keep one login system for thinkers and admins. Admin is a role on `profiles`, not a second password.
- Promote only the reviewing email with the SQL above. Do not put a service-role key in the Vite app.
- Leave the handwritten-essays bucket private. The desk uses signed URLs.
- When payments go live, replace the manual `is_paid` toggle with Stripe webhooks that set the same column.

## Scripts

- `npm run dev` — local studio
- `npm run build` — typecheck and production build
- `npm test` — unit tests
- `npm run typecheck` — TypeScript only
