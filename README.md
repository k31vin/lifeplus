# Life Plus Limited

A rebuild of [lifeplus.co.ke](https://lifeplus.co.ke/) as a Next.js site. Copy, courses, and services come from the live site and the May 2023 company profile. Contact enquiries, quotation requests, and course registrations are stored in Postgres.

## Run it

Postgres is Docker Compose. Node.js 22 is assumed.

```bash
docker compose up -d
cp .env.example .env
npm install
npm run db:setup
npm run dev
```

Open http://127.0.0.1:3000.

`npm run db:setup` applies the Drizzle schema (`drizzle-kit push`) and seeds services, courses, and the two published course reviews. It does not delete rows already in `enquiries`.

The local database user, password, and database name are all `lifeplus`. That password is for this Compose file only.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/services` | All services |
| `/services/[slug]` | One service |
| `/training` | Course search and filters |
| `/training/[slug]` | Course detail and registration |
| `/events` | Events (none are published) |
| `/testimonials` | Reviews that exist on course pages |
| `/questions` | Listed quizzes and sourced answers |
| `/about` | Brochure: vision, mission, values, team, clients |
| `/contact` | Enquiry form |
| `/quotation` | Quotation form |
| `/register` | Course registration |

Service slugs: `occupational-health-and-safety`, `environmental-audits`, `disaster-preparedness`, `emergency-response-training`, `medical-equipment`, `emergency-medical-support`.

Course slugs: `occupational-health-safety`, `advanced-cardiac-life-support-acls`, `fire-marshall-training`, `first-aid-course`, `basic-life-support`.

Training filters are a GET form: `level` (`beginner`, `intermediate`, `advance`), `category` (`Medical Programs`, `Health & Safety Programs`, `Rescue Services`, `General`), and `q`.

## Postgres

Schema source: `lib/db/schema.ts`. A snapshot of the applied database is `drizzle/schema.sql`.

| Table | Role |
| --- | --- |
| `services` | Seeded consultancy, audit, training, equipment, and support services |
| `courses` | Seeded programmes, with level, category, listed price, and sections |
| `reviews` | The two reviews published on course pages |
| `enquiries` | Contact, quotation, and registration requests |

`enquiries.type` is `contact`, `quotation`, or `registration`.

`enquiries.source`, `enquiries.status`, and `enquiries.created_at` are the fields a later CRM sync can use. New rows are `source = website` and `status = new`. The status check also allows `in_review` and `closed`. This app does not call a CRM, send email, or change status after insert.

## What was checked

Against http://127.0.0.1:3000 with Postgres running:

- Home, including the hero, services, and course list
- Environmental audits service page
- Training filter: Beginner returns Fire Marshall Training and First Aid Course; Medical Programs returns ACLS and Basic Life Support; Rescue Services is empty
- One successful submit each of the enquiry, quotation, and registration forms, then the matching `enquiries` rows (`source` website, `status` new). Those test rows were removed afterwards

The dev server for this workspace is `npm run dev` on port 3000.

## Left out on purpose

These were not copied because they are not established by the live pages or the company profile, or because this pass does not include them:

- User login, signup, and online payment. The old site has a Joomla login and a Buy Now price. Registration here records a request and does not take payment.
- Quiz questions. Four quizzes are listed (titles and durations). Opening them on the live site requires a login, and the questions are not public.
- Public events. The events page is empty. The ACLS page says that course runs monthly and does not give a date.
- The homepage counters for students, trainers, and training programmes. They read 0, so they are not shown and not replaced with other numbers.
- Email delivery of form submissions, and any CRM sync.
- The AI roadmap in the internal strategy note. It is not public site copy.
- Named steps of a four-level safety maturity ladder. The profile refers to a safety chain and to maturity. The step names are not in the profile text.
- “Certified by the New York State Department of Education” and “Language Programs For all Students”. Both sit on the language-school template and are not in the profile.
- French and Arabic. The live `<head>` has hreflang links. No translated pages were used.
- A downloadable brochure. The PDF linked from the live homepage returns 404.
- Prices for consultancy, environmental audit, equipment, rescue, ambulatory care, home care, or basic counselling support. None are published. Basic counselling support is named in the profile and has no course page.
- The BLS page’s all-week “Whole Day” class grid, which reads as an unset timetable.
- The contact-page hours “Monday–Saturday 8:00–18:00”. The site header, and this rebuild, use Monday–Friday 8:00–17:00.

Where a live course page disagrees with itself, both facts stay. Fire Marshall Training is listed at $75 and the body also states Kshs 7,500. Basic Life Support is listed as 1 day and the description says 2 days. A few obvious typos in course text were corrected (scalds, resuscitation). The live ACLS summary is cut off at “prearres”; the course page completes that word as prearrest.
