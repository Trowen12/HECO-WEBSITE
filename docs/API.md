# Public API

Base path: `/api/public`

## POST `/contact`
```json
{"name":"Jane Doe","email":"jane@example.org","subject":"Partnership enquiry","message":"Please contact me."}
```
Returns HTTP 201 and `{"status":"received"}` when persisted.

## POST `/volunteers`
```json
{"fullName":"Jane Doe","email":"jane@example.org","phone":"+256...","areaOfInterest":"Community training","skills":"Project coordination","message":"I would like to volunteer."}
```
Returns HTTP 201 and `{"status":"received"}` when persisted.

OpenAPI/Swagger UI: `/swagger-ui.html`.
