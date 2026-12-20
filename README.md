# Class 12 English 1: Conduct Score Tracker

A bilingual (Vietnamese and English) web app that turns my class's conduct records into something the whole class can read: who has lost the most points, which violations are the most common, how the class ranks against other classes, and who should join the next activity.

**Live site:** https://thidua12av1.vercel.app/

Built by Dao Minh Hai, Class 12 English 1, Le Quy Don High School for the Gifted.

## Features

* **Ranking:** every student ranked by the total points deducted during the school year.
* **Activities:** suggests classmates for school activities, starting with those who have lost the most points and picking at random once nobody is left. The activity history is shared with the whole class, and only the admin can add or delete entries.
* **Violations:** violation types with search by name and a filter by week, each student's own list of violations and deductions, and the class's rank against other classes, filterable by grade.
* **Wheel:** a random wheel that picks students from the whole class or by score criteria.
* **Comfort:** Vietnamese and English switch (in English, names appear without diacritics and violation names are translated), light and dark theme, a popup with each student's details, and a responsive layout.
* **Admin login:** protected by a password that never appears in the code.

## How it works

1. The page reads the class's conduct records from the school's competition database (Firebase Firestore: classes, weekly records and totals), then keeps only Class 12 English 1 and the current school year. The app only reads from it.
2. Student names are normalised and matched to the class roster in `index.html`, so spelling variants (for example Hòa and Hoà, or shortened names) end up as one person.
3. The shared activity history is stored in Upstash Redis through a Vercel serverless function, `api/hoatdong.js`. Reading is open. Adding or deleting needs the admin password, which is compared with a timing-safe hash, and 10 wrong attempts lock that address for 10 minutes.

## Tech stack

* Plain HTML, CSS and JavaScript in a single `index.html`, with no build step
* Firebase JavaScript SDK v10, loaded from the CDN
* Vercel serverless function (Node.js)
* Upstash Redis (REST API)
* A grass background drawn on a canvas

## Project structure

```text
thidua12av1/
├── index.html          # the whole front end
├── api/
│   └── hoatdong.js     # serverless function for the shared activity history
├── logo-truong.png     # school logo
└── logo-lop.png        # class logo
```

## Setup and deployment

1. Fork or clone this repository.
2. In `index.html`, set `LOP` to your class name exactly as it appears in the school's records, and replace `DS_LOP` with your own class roster.
3. Import the repository into Vercel.
4. Add these environment variables in Vercel:
   * `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` and `KV_REST_API_TOKEN` if you add Upstash through the Vercel integration)
   * `ADMIN_PASSWORD`
5. Deploy.

## Data and privacy

The records shown by the app come from my class and the school's competition site. If you reuse this project, replace the roster with your own and make sure you have permission to show your classmates' records. The admin password and the Upstash token are kept in environment variables and are never part of the code.
