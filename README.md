# CodeAcademy — Distributed Microservices & Micro-Frontend E-Learning Platform

[![Java](https://img.shields.io/badge/Java-21-ED8B00?style=flat-square&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4-6DB33F?style=flat-square&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL-8.0.44-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-MFE-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)

**CodeAcademy** is a full-stack e-learning web application refactored from a monolithic architecture into a distributed **Microservices backend** (Java 21, Spring Boot 3.4, MySQL 8.0.44, Docker) and a modular **Micro-Frontend (MFE) workspace** (`shell`, `auth-mfe`, `catalog-mfe`, `student-mfe`) built with React, TypeScript, and Vite.

---

## Table of Contents

- [Architecture & Key Engineering Highlights](#architecture--key-engineering-highlights)
- [Application Screenshots](#application-screenshots)
- [System & Folder Structure](#system--folder-structure)
- [Step-by-Step Setup & Execution Guide](#step-by-step-setup--execution-guide)
  - [Step 1: Provision MySQL 8.0 Database & Seed Course Data](#step-1-provision-mysql-80-database--seed-course-data)
  - [Step 2: Configure & Run Microservices Backend (Ports 8081–8085)](#step-2-configure--run-microservices-backend-ports-80818085)
  - [Step 3: Configure Course Banners & Payment QR Assets](#step-3-configure-course-banners--payment-qr-assets)
  - [Step 4: Install & Start Micro-Frontend Applications](#step-4-install--start-micro-frontend-applications)
  - [Step 5: Verify End-to-End Workflows](#step-5-verify-end-to-end-workflows)
- [API Gateway Route Reference](#api-gateway-route-reference)
- [Troubleshooting](#troubleshooting)

---

## Architecture & Key Engineering Highlights

- **Domain-Driven Microservices (`Ports 8081–8085`)**: Decoupled services for API routing/CORS (`8081`), authentication & user profiles (`8082`), course catalog & administration (`8083`), student enrollments (`8084`), and UTR payment verification (`8085`).
- **Micro-Frontend Federation (`codeacademy-mfe`)**: Independent frontend modules (`shell`, `auth-mfe`, `catalog-mfe`, `student-mfe`) enabling isolated development, asset management, and role-aware navigation.
- **Relational Data Modeling (`MySQL 8.0.44`)**: Uses `BINARY(16)` UUID storage (`UNHEX(REPLACE(UUID(), '-', ''))`), unique course slugs, and catalog-backed `thumbnail_url` asset paths.
- **End-to-End Enrollment & Payment Lifecycle**: Supports course browsing, slug-based course detail views, enrollment creation (`PENDING_PAYMENT`), QR-based payment submission with transaction/UTR references, and administrative payment review.

---

## Application Screenshots

> Place your two screenshots inside a `docs/screenshots/` folder (or update the relative paths below to match where you save them in your repository).

```md
![CodeAcademy home page](screenshots/01-homepage.png)
```

### 1. Course Catalog & Micro-Frontend View

![CodeAcademy Course Catalog Screenshot](docs/screenshots/course-catalog.png)
![Course listing](screenshots/02-course-list.png)
_Course catalog displaying programming courses, pricing, levels, durations, and banner artwork served from `public/images/`._

### 2. Course Enrollment & QR Payment Checkout View

![CodeAcademy Enrollment and Payment Checkout Screenshot](docs/screenshots/enrollment-payment.png)
![Payment QR section](screenshots/07-payment-qr.png)
_Enrollment confirmation with reference ID (`ENR-...`), official payment QR code (`VITE_PAYMENT_QR_IMAGE`), amount summary, and Transaction/UTR reference submission form._

### 1. Home Page

![Home page](screenshots/01-homepage.png)

### 2. Course Listing

![Course listing](screenshots/02-course-list.png)

### 3. Course Details

![Course details](screenshots/03-course-details.png)

### 4. Registration

![Registration page](screenshots/04-register.png)

### 5. Login

![Login page](screenshots/05-login.png)

### 6. Enrollment Form

![Enrollment form](screenshots/06-enrollment-form.png)

### 7. Payment QR

![Payment QR section](screenshots/07-payment-qr.png)

### 8. Student Dashboard

![Student dashboard](screenshots/08-student-dashboard.png)

---

## System & Folder Structure

```text
codeacademy/
├── backend/
│   ├── api-gateway/             # Port 8081 - Routing, CORS, gateway entry point
│   ├── auth-service/            # Port 8082 - Registration, JWT authentication, /api/users/me
│   ├── course-service/          # Port 8083 - Course catalog, CRUD, admin controls
│   ├── enrollment-service/      # Port 8084 - Student enrollments & internal status hooks
│   └── payment-service/         # Port 8085 - Student UTR submission & admin approval/rejection
├── codeacademy-mfe/
│   ├── auth-mfe/                # Login, registration, and auth session UI
│   ├── catalog-mfe/
│   │   └── public/images/       # Course banner images (*.png / *.jpg)
│   ├── shell/
│   │   └── public/images/       # Host public assets & banners/QR fallback
│   ├── student-mfe/
│   │   └── public/images/       # Payment QR image (e.g., payment-qr.png)
│   └── README.md
└── docs/
    └── screenshots/
        ├── course-catalog.png
        └── enrollment-payment.png
```

---

## Step-by-Step Setup & Execution Guide

### Step 1: Provision MySQL 8.0 Database & Seed Course Data

1. Start **MySQL 8.0.44** and select `codeacademy_db`.
2. Ensure the `courses` table uses `BINARY(16)` UUID primary keys (`UNHEX(REPLACE(UUID(), '-', ''))`) and enforces uniqueness on `slug`.
3. Insert or update course records with their `thumbnail_url` paths pointing to `/images/<filename>`:

```sql
USE codeacademy_db;

SET SQL_SAFE_UPDATES = 0;

INSERT INTO courses (
    id,
    active,
    created_at,
    description,
    duration_weeks,
    language,
    level,
    price,
    short_description,
    slug,
    thumbnail_url,
    title
) VALUES
(
    UNHEX(REPLACE(UUID(), '-', '')),
    1,
    NOW(6),
    'Build full-stack web applications using MongoDB, Express.js, React, and Node.js with REST APIs, authentication, state management, and deployment.',
    10,
    'JavaScript',
    'INTERMEDIATE',
    4499.00,
    'Full-stack web development with MongoDB, Express, React, and Node.js.',
    'mern-stack-development',
    '/images/mern-stack-banner.jpg',
    'MERN Stack'
),
(
    UNHEX(REPLACE(UUID(), '-', '')),
    1,
    NOW(6),
    'Learn server-side scripting with PHP including variables, control structures, functions, forms, sessions, file handling, and dynamic web pages.',
    5,
    'PHP',
    'BEGINNER',
    1999.00,
    'Core PHP programming for dynamic web pages, forms, and sessions.',
    'php-programming',
    '/images/php-banner.png',
    'PHP Programming'
),
(
    UNHEX(REPLACE(UUID(), '-', '')),
    1,
    NOW(6),
    'Master relational database design and SQL with MySQL including tables, keys, joins, indexes, transactions, views, and query optimization.',
    5,
    'SQL',
    'BEGINNER',
    1999.00,
    'Hands-on MySQL database design, queries, joins, and optimization.',
    'mysql-database',
    '/images/mysql-banner.png',
    'MySQL Database'
)
ON DUPLICATE KEY UPDATE
    thumbnail_url = VALUES(thumbnail_url),
    active = VALUES(active);

SET SQL_SAFE_UPDATES = 1;
```

4. Verify seeded rows and banner paths:

```sql
SELECT title, slug, language, level, price, active, thumbnail_url
FROM courses
ORDER BY created_at DESC;
```

---

### Step 2: Configure & Run Microservices Backend (Ports 8081–8085)

1. Verify inter-service URLs and MySQL datasource properties across all five Spring Boot 3.4 / Java 21 services.
2. Start or run the Docker containers / services on their assigned ports:
   - **API Gateway**: `http://localhost:8081`
   - **Auth Service**: `http://localhost:8082`
   - **Course Service**: `http://localhost:8083`
   - **Enrollment Service**: `http://localhost:8084`
   - **Payment Service**: `http://localhost:8085`
3. Confirm gateway health and routing by requesting `GET http://localhost:8081/api/courses?page=0&size=20`.

---

### Step 3: Configure Course Banners & Payment QR Assets

1. Place course banner images inside `public/images/` for the catalog/host MFE (`catalog-mfe/public/images/` and `shell/public/images/`):
   - `python-banner.png`, `java-banner.png`, `c-banner.png`, `cpp-banner.png`
   - `fullstack-java-spring-banner.png`, `dsa-cpp-banner.jpg`, `mern-stack-banner.jpg`
   - `php-banner.png`, `mysql-banner.png`
2. Place your payment QR image in `public/images/` for the payment/host MFE (e.g., `student-mfe/public/images/payment-qr.png` and `shell/public/images/payment-qr.png`).
3. Configure `.env` in your frontend app(s):

```env
VITE_API_BASE_URL=http://localhost:8081/api
VITE_PAYMENT_QR_IMAGE=/images/payment-qr.png
```

---

### Step 4: Install & Start Micro-Frontend Applications

1. Open a terminal in each MFE directory (`shell`, `auth-mfe`, `catalog-mfe`, `student-mfe`) and install dependencies:

```bash
npm install
```

2. Start each micro-frontend development server:

```bash
npm run dev
```

3. Open the host/shell application in your browser (for example, `http://localhost:5173`).

---

### Step 5: Verify End-to-End Workflows

1. **Catalog & Banners**: Browse courses and confirm every active course card loads its `thumbnail_url` image with HTTP `200` and zero broken image icons.
2. **Authentication**: Register or log in as a `STUDENT` or `ADMIN` and verify JWT bearer requests reach `/api/users/me`.
3. **Enrollment & Payment Submission**: Select a course, create an enrollment (`PENDING_PAYMENT`), confirm the payment QR renders from `VITE_PAYMENT_QR_IMAGE`, and submit a Transaction/UTR reference.
4. **Admin Verification**: Log in as `ADMIN` to review pending payments and approve or reject submissions.

---

## API Gateway Route Reference

| Domain           | Routes via `http://localhost:8081`                                       | Target Service                 |
| :--------------- | :----------------------------------------------------------------------- | :----------------------------- |
| **Auth & Users** | `/api/auth/**`, `/api/users/**`                                          | `auth-service` (`:8082`)       |
| **Courses**      | `/api/courses/**`                                                        | `course-service` (`:8083`)     |
| **Enrollments**  | `/api/enrollments/**`, `/api/internal/**`                                | `enrollment-service` (`:8084`) |
| **Payments**     | `/api/payments/**`, `/api/student/payments/**`, `/api/admin/payments/**` | `payment-service` (`:8085`)    |

---

## Troubleshooting

- **MySQL Error `1062` (Duplicate entry on `slug`)**: A course with that `slug` already exists; use `UPDATE` or `INSERT ... ON DUPLICATE KEY UPDATE` instead of plain `INSERT`.
- **MySQL Error `1175` (Safe update mode)**: Wrap non-key `WHERE` updates in `SET SQL_SAFE_UPDATES = 0;` and `SET SQL_SAFE_UPDATES = 1;`.
- **Broken Course Banners (`404`)**: Confirm the exact filename and extension (`.png` vs `.jpg`) in `thumbnail_url` matches the file inside `public/images/` of the MFE/host origin serving the page.
- **QR Placeholder Still Visible**: Verify `VITE_PAYMENT_QR_IMAGE` is set in `.env` and restart `npm run dev` so Vite reloads environment variables.
