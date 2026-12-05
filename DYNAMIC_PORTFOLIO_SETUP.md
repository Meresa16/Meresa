# Dynamic portfolio setup

The repository's existing Node and Python services are for the crypto/BigQuery feature; neither currently provides portfolio CRUD, a portfolio database, or administrator authentication. The portfolio frontend is deployed as a Vite SPA on Vercel. This feature therefore uses Supabase (managed PostgreSQL, Auth, PostgREST and Storage) rather than coupling portfolio content to the unrelated crypto service.

## 1. Create and configure Supabase

1. Create a Supabase project.
2. Open the SQL Editor and run `supabase/migrations/202612050001_dynamic_portfolio.sql`.
3. Run `supabase/seed/202612050001_portfolio_seed.sql` to import the current portfolio starter records. Review each imported record in `/admin` before relying on it.
4. In Authentication, create the administrator user with a strong password.
5. Set that user's **app_metadata** role to `admin` using a trusted server-side/admin operation. Do not set the role in user-editable metadata. Example using the Supabase dashboard SQL editor:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'YOUR_ADMIN_EMAIL';
```

6. Copy the project URL and anon/publishable key into `frontend_portfolio/.env.local` using the names in `.env.example`.
7. Add the same two variables to the Vercel project for Production and Preview, then redeploy.

The anon/publishable key is intended for browser use. Never put a service-role key, database password, or admin credential in any `VITE_*` variable.

## 2. Admin dashboard

Visit `/admin`. Sign in with the administrator account created above. Row-level security permits public reads only for published content and permits writes only for authenticated users whose signed JWT app_metadata role is `admin`.

Content records use a section discriminator and JSONB payload so the dashboard can evolve without a migration for every optional CV field. The supported sections are profile, experience, education, certification, skill_category, skill, project, language, award and publication.

## 3. Content shape

Use a clear title and keep section-specific fields in the JSON object. For example, an experience record can use:

```json
{
  "organization": "Wegagen Bank S.C.",
  "position": "Cyber Data Analytics and System Administration Officer I",
  "employmentType": "Full-time",
  "location": "Addis Ababa, Ethiopia",
  "startDate": "2025-01",
  "endDate": null,
  "current": true,
  "description": "Supports enterprise fraud management data integration and platform administration.",
  "responsibilities": [],
  "achievements": [],
  "technologies": []
}
```

A certification record should distinguish formal certifications from training using a `credentialType` value such as `certification`, `course` or `training`. Do not publish confidential credential documents.

## 4. Important deployment notes

- This repository's Vercel deployment currently rewrites SPA routes to `index.html`; the new `/admin` route is a client-side route.
- Supabase is a required external service. The repository branch cannot provision the project or set Vercel secrets on your behalf.
- The migration creates a publicly readable media bucket with administrator-only upload and delete policies. Only upload files that are intended to be publicly visible on the portfolio.
- The admin editor provides section-specific forms for profile, experience, education, certifications, skill categories, skills, projects, languages, awards and publications. It supports draft/published state, display ordering, title search, and image/PDF upload with previews. List fields accept comma-separated or newline-separated values.
- Public experience, education, skills and projects pages read published records from Supabase. When Supabase is not configured, those pages use a limited local fallback. When Supabase is configured, unpublished records remain hidden and the public pages do not fall back to stale hardcoded content.
- The homepage and About page read the published profile record. Set `photoUrl` for the profile image; image uploads from the Profile editor populate this field automatically. Other uploaded files populate `mediaUrl` and are rendered as image previews or PDF links where appropriate.
- The Resume page reads published database records and provides Full CV and Concise CV previews. Download PDF opens the browser print dialog; choose Save as PDF. The generated output reflects published records at the time it is loaded.
- A GitHub Actions workflow (`.github/workflows/portfolio-ci.yml`) runs TypeScript typechecking, Vitest unit tests, ESLint and a production build on feature-branch pushes and pull requests to `main`. The utility tests cover list parsing, external URL validation and date-range formatting.
- Starter data deliberately omits employment and education dates that were not confirmed. The INSA Application Software Developer dates are retained as 22-Dec-2019 to 24-Dec-2022. Verify each certificate issuer/title and project description before treating the imported records as final CV claims.
