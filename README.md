# thidua12av1

![Stack](https://img.shields.io/badge/Frontend-Vanilla%20JS%20%7C%20HTML5%20%7C%20CSS3-1D1B17?style=flat-square)
![Backend](https://img.shields.io/badge/Backend-Vercel%20Serverless%20%7C%20Upstash%20Redis-0070F3?style=flat-square)
![Database](https://img.shields.io/badge/Data-Firebase%20Firestore%20(Read--Only)-4A7A43?style=flat-square)

**thidua12av1** is a bilingual (Vietnamese/English) conduct score tracker for Class 12 English 1 at Le Quy Don High School for the Gifted, built without third-party frontend frameworks. It transforms raw school competition records into a readable class dashboard—tracking point deductions, common violations, inter-class rankings, and fair student selection for school activities.

**[Launch Live Web App](https://thidua12av1.vercel.app/)** *(Built by Dao Minh Hai; public read-only view with admin-protected activity management)*

---

## Interface Preview

| Conduct Ranking & Violations | Activity Picker & Random Wheel |
| :---: | :---: |
| ![Dashboard View](assets/dashboard_view.png) | ![Wheel View](assets/wheel_view.png) |

---

## Key Features

- **Conduct Ranking:** Ranks every student by total points deducted across the school year, with interactive detail popups for individual breakdowns.
- **Smart Activity Suggestions:** Recommends classmates for school activities by prioritizing students with the most deducted points, falling back to random selection once the pool is exhausted. Includes a class-wide shared activity log with admin-only add/delete controls.
- **Violation Explorer & Class Standings:** Browse violation types with name search and weekly filters, inspect per-student deduction histories, and track the class's rank against other classes (filterable by grade).
- **Random Picker Wheel:** Interactive wheel to select students either from the entire class or filtered by score criteria.
- **Bilingual & Adaptive UI:** Instant Vietnamese/English toggle (English mode strips diacritics from student names and translates violation labels), Light/Dark themes, a custom canvas-drawn grass background, and a responsive layout.

---

## Technical Architecture & Security

- **Zero-Build Single-File Frontend (`index.html`):** Bundles all UI, state management, canvas rendering, and responsive layouts into a single HTML/CSS/Vanilla JS file, loading Firebase JavaScript SDK v10 directly via CDN.
- **Read-Only Firestore Ingestion & Name Normalization:**
  - Pulls competition data (classes, weekly records, and totals) strictly in read-only mode from Firebase Firestore, filtering for Class 12 English 1 and the current school year.
  - Normalizes and maps raw student names against the class roster in `index.html` so spelling variants (e.g., `Hòa` vs. `Hoà`, or shortened names) consolidate accurately under one student.
- **Serverless Activity API & Admin Auth (`api/hoatdong.js`):**
  - Built as a Node.js Vercel Serverless Function backed by **Upstash Redis** over REST.
  - Public read access for the shared activity history; write and delete operations require an admin password stored exclusively in environment variables.
  - Verifies credentials using a timing-safe hash comparison and enforces rate-limiting that locks out an address for 10 minutes after 10 consecutive failed attempts.

---

## Repository Structure

```text
thidua12av1/
├── api/
│   └── hoatdong.js     # Vercel serverless API for shared activity history, auth, and rate-limiting
├── index.html          # Complete single-file frontend (UI, Firestore reader, canvas, wheel)
├── logo-lop.png        # Class logo
└── logo-truong.png     # School logo

## Data and privacy

The records shown by the app come from my class and the school's competition site. If you reuse this project, replace the roster with your own and make sure you have permission to show your classmates' records. The admin password and the Upstash token are kept in environment variables and are never part of the code.
