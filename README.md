# AgencyHub — Agency Website + Admin Panel

A complete, sellable agency/business website built with **Spring Boot 3 (Java 17)** and **React 18 (Vite)**. Every piece of content — services, portfolio projects, testimonials, team, contact details, hero text — is managed from a built-in admin panel. Your client never touches code.

## What's included

**Public website**
- Home (hero, services, featured work, testimonials, CTA)
- Services with pricing labels
- Portfolio with category filtering
- About (team + testimonials)
- Contact form that saves inquiries to the database
- Fully responsive, SEO-friendly markup

**Admin panel** (`/admin`)
- JWT-secured login
- Dashboard with content stats and open-inquiry count
- Full CRUD for Services, Projects, Testimonials, Team
- Inquiry inbox: view, resolve, reply-by-email, delete
- Site settings: site name, hero text, contact details, social links
- Change-password screen

**Backend**
- REST API: public endpoints + JWT-protected admin endpoints
- H2 file database by default (zero setup, data persists in `./data`)
- PostgreSQL profile ready for production
- Sample content seeded automatically on first run

## Quick start

### 1. Backend (port 8080)
```bash
cd backend
mvn spring-boot:run
```
Requires Java 17+ and Maven. First run seeds sample data and the admin user.

### 2. Frontend (port 5173)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173 — the Vite dev server proxies `/api` to the backend.

### 3. Admin login
- URL: http://localhost:5173/admin
- Username: `admin`
- Password: `admin123`

**Change the password immediately** (Admin → Site settings → Change admin password).

## Before selling / deploying — checklist

1. **JWT secret** — set a long random value for `app.jwt.secret` in `backend/src/main/resources/application.yml` (or via env var `APP_JWT_SECRET`).
2. **Admin password** — change it from the Settings page.
3. **Database** — switch to PostgreSQL for production:
   ```bash
   mvn spring-boot:run -Dspring-boot.run.profiles=postgres
   ```
   Update the connection details under the `postgres` profile in `application.yml`.
4. **CORS** — add your production domain to `app.cors.allowed-origins`.
5. **Branding** — update site name, hero text, contact details from the admin Settings page (no code changes needed).

## Single-jar production deploy

Build the frontend into the Spring Boot jar so you deploy one file:

```bash
cd frontend
npm run build
cp -r dist/* ../backend/src/main/resources/static/

cd ../backend
mvn clean package -DskipTests
java -jar target/agencyhub-1.0.0.jar
```

The whole site (frontend + API) now runs on port 8080. Put Nginx/Caddy in front for HTTPS. A ₹400–800/month VPS (DigitalOcean, Hetzner, AWS Lightsail) is enough.

> Note for single-jar deploys: React Router handles client-side routes. Add a fallback controller that forwards unknown non-API paths to `index.html`, or serve the frontend separately (Netlify/Vercel) with `VITE_API_BASE` pointing at your API domain.

## Adding a new content type (how to extend)

1. Create an entity in `backend/.../model` and a repository in `.../repository`.
2. Add CRUD endpoints in `AdminController` and a public endpoint in `PublicController` (copy an existing block).
3. Describe the fields in `frontend/src/admin/resources.js` and add one route in `App.jsx` — the generic `ResourcePage` component renders the whole admin UI for it automatically.

## Project structure

```
backend/
  src/main/java/com/agencyhub/
    config/        SecurityConfig, JWT filter/util, DataSeeder
    controller/    Auth, Public, Admin (CRUD)
    dto/           Login + password DTOs
    model/         JPA entities
    repository/    Spring Data repositories
  src/main/resources/application.yml
frontend/
  src/
    pages/         Public site pages
    admin/         Admin panel (login, dashboard, generic CRUD, inquiries, settings)
    components/    Layout (navbar, footer, site-settings context)
    api.js         Fetch wrapper with JWT handling
    styles.css     Design system
```

## Default API endpoints

| Method | Path | Auth |
|---|---|---|
| POST | /api/auth/login | — |
| POST | /api/auth/change-password | JWT |
| GET | /api/public/services, /projects, /testimonials, /team, /settings | — |
| POST | /api/public/contact | — |
| GET | /api/admin/stats | JWT |
| GET/POST/PUT/DELETE | /api/admin/{services,projects,testimonials,team} | JWT |
| GET/PATCH/DELETE | /api/admin/inquiries | JWT |
| GET/PUT | /api/admin/settings | JWT |
