# Admin broadcast email API

All endpoints are under `/api/v1` and require an admin or super-admin bearer token.

## Send a broadcast

`POST /auth/admin/broadcasts`

```bash
curl -X POST https://www.bellsuniversityalumni.com/api/v1/auth/admin/broadcasts \
  -H "Authorization: Bearer <admin-token>" \
  -F 'subject=Alumni update' \
  -F 'title=A message from the Alumni Association' \
  -F $'body=Hello alumni,\n\nHere is the latest update.' \
  -F 'studentType=MSC' \
  -F 'image=@./announcement.jpg'
```

Send `multipart/form-data`. `subject`, `title`, and `body` are required text fields. `studentType` may be omitted or set to `all` to target every student, or one of `undergraduate`, `MSC`, `PGD`, `PHD`, `MBA`, `M.ENG`, `M.PHIL`. The matching is case-insensitive. Optionally attach one `image` field (JPEG, PNG, WebP, or GIF, maximum 5 MB). The image is uploaded to Cloudinary and displayed inline in the designed email as a hosted hero image; it is not sent as an attachment. The returned broadcast history includes its `imageUrl`. Body text is escaped and displayed with readable spacing. The endpoint sends individual messages through Resend, in groups of ten concurrent requests, so recipients do not see each other's addresses.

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

## Automatic accounts for clearance payments

Successful payment verification now creates a student account for any `ALUMNI CLEARANCE DUES` variant when no account exists for that matric number or email. The account uses the clearance transaction's student type, is marked verified, and gets a random temporary password stored as a bcrypt hash. A welcome email contains the temporary password and directs the student to sign in and use Forgot Password to replace it. Existing accounts keep their password; their student type is synchronized from the completed clearance payment.

To process past payments, run `npm run backfill:clearance-accounts` with `MONGO_URI` and `RESEND_API_KEY` configured. It considers completed clearance payments, uses the latest payment per matric number, creates only missing accounts, and emails credentials only for accounts it creates. It prints a summary of created accounts and email failures. The script is safe to rerun; use the student password reset flow if a welcome email could not be delivered.

## Backfill student types for existing accounts

Run `npm run backfill:student-types` with `MONGO_URI` configured. For each email, the script uses the latest completed transaction whose type is an `ALUMNI CLEARANCE DUES` variant and maps that transaction to the student type. It updates matching student records and leaves students without a qualifying dues transaction unchanged. It is safe to rerun.
