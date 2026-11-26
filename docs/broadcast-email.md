# Admin broadcast email API

All endpoints are under `/api/v1` and require an admin or super-admin bearer token.

## Send a broadcast

`POST /auth/admin/broadcasts`

```json
{
  "subject": "Alumni update",
  "title": "A message from the Alumni Association",
  "body": "Hello alumni,\n\nHere is the latest update.",
  "studentType": "MSC"
}
```

`subject`, `title`, and `body` are required strings. `studentType` may be omitted or set to `all` to target every student, or one of `undergraduate`, `MSC`, `PGD`, `PHD`, `MBA`, `M.ENG`, `M.PHIL`. The matching is case-insensitive. The HTML email uses the existing Alumni visual style; body content is escaped and displayed as plain text. The endpoint sends individual messages through Resend, in groups of ten concurrent requests, so recipients do not see each other's addresses.

A successful or partially successful send returns the broadcast ID and counts:

```json
{
  "message": "Broadcast processing completed",
  "broadcastId": "...",
  "recipientCount": 25,
  "sentCount": 24,
  "failedCount": 1
}
```

HTTP `200` means all sends succeeded; `207` means some sends failed. A failed Resend call is recorded per recipient. A `400` indicates invalid input, and `404` means the audience has no students.

## Broadcast history

`GET /auth/admin/broadcasts?page=1&limit=20`

Returns newest first, with pagination metadata. Each item stores the content, audience, initiating admin, creation time, total recipient count, sent/failed counts, and the recipient level outcome (`sent` or `failed`, with error details for failures).

## Student signup

`POST /auth/signup` now requires `studentType` with one of the values listed above, for example:

```json
{ "email": "alumni@example.com", "password": "...", "studentType": "undergraduate" }
```

## Backfill existing students

Run `npm run backfill:student-types` with `MONGO_URI` configured. For each email, the script selects its latest completed transaction whose type is an `ALUMNI CLEARANCE DUES` variant and maps that transaction to the student type. It updates students with a matching email, leaves students without a qualifying dues transaction unchanged, and is safe to rerun.
