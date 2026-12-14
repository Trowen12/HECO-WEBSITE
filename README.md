# HECO Website — Full-stack starter

A structured implementation starter based on the supplied HECO master brief.

## Stack
- Public/admin frontend: Angular (standalone components), TypeScript, SCSS
- Backend: Java 21, Spring Boot 3.5, Spring Security, Spring Data JPA, Flyway
- Database: MySQL 8 (`heco`)
- API documentation: Springdoc OpenAPI

## Important status
This is a runnable foundation, not a claim that every production requirement in the brief is already complete. It includes public page routes and page shells, a responsive HECO design system, admin shell, REST endpoints for contact and volunteer submissions, persistence entities/repositories, a Flyway schema, and setup documentation.

Before production:
1. Replace the clearly marked image/video placeholders with HECO-approved assets.
2. Verify the organisation's phone, office location, social links, legal text, objectives and programme details.
3. Configure production secrets and HTTPS.
4. Add a payment-provider integration only after HECO supplies authorised credentials and provider requirements.
5. Complete the CMS editing workflows, role/permission screens, media storage, newsletter provider, audit logging, and automated tests.
6. Review all content and accessibility with HECO.

## Project structure
- `frontend/` Angular public website and admin route shell
- `backend/` Spring Boot API
- `database/` MySQL/Flyway migration
- `docs/` content, media and deployment checklists

## Run backend
Requirements: Java 21, Maven, MySQL 8.

Create database:
```sql
CREATE DATABASE heco CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
Set environment variables:
```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/heco"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your-local-password"
$env:JWT_SECRET="replace-with-a-long-random-secret-at-least-32-bytes"
```
Then:
```powershell
cd backend
mvn spring-boot:run
```
API base: `http://localhost:8080/api`
Swagger UI: `http://localhost:8080/swagger-ui.html`

## Run frontend
Requirements: Node.js 20+ and Angular CLI 20+.
```powershell
cd frontend
npm install
npm start
```
Frontend: `http://localhost:4200`

The Angular proxy forwards `/api` to `http://localhost:8080`.

## Security note
The starter does not contain production credentials. Configure secrets using environment variables or a secrets manager. Do not commit `.env`, credentials, private keys or production database dumps.
