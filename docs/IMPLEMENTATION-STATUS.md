# Implementation status and completion plan

## Included in this starter
- HECO colour and typography tokens.
- Responsive public-site shell and route/page layouts for all primary sections.
- Homepage/about timeline and five-stage approach presentation.
- Contact and volunteer forms with frontend validation and backend persistence.
- Spring Boot API, MySQL configuration, Flyway migration, OpenAPI and basic security boundary.
- Separate admin portal shell with no insecure default credentials.
- Setup and asset replacement documentation.

## Not yet production-complete
- Final photographic assets, approved logo artwork and real video files.
- Complete CMS (editable page sections, drag ordering, publishing workflow).
- Admin authentication with JWT issuance/refresh/revocation and password reset.
- Super Admin bootstrap, user management, role/permission administration and audit log.
- Media storage, scanning, thumbnail generation and protected upload/delete workflows.
- News/article CRUD and public article detail pages.
- Newsletter subscription and unsubscribe provider integration.
- Donation payment-provider integration and reconciliation.
- Finance reports and donor receipts.
- Legal copy review, privacy/cookie consent implementation.
- Automated unit, integration, end-to-end, security and accessibility tests.
- Production deployment configuration and monitoring.

The backend currently uses HTTP Basic as a development access boundary for non-public endpoints. It is not the requested final JWT implementation and must be replaced before production. Public submission endpoints are open to the internet; add rate limiting, abuse prevention, spam controls and retention policy before public launch.
