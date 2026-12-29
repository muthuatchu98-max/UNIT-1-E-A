# Security Specification — 24CEO07 Digital Learning Portal (`users` Collection)

## 1. Data Invariants
1. Every document in `/users/{userId}` MUST have a document ID equal to `request.auth.uid` and matching `^[a-zA-Z0-9_\-]+$` (≤ 128 chars).
2. Only authenticated verified accounts (`request.auth.token.email_verified == true` and valid `email` matching `^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$`) may create, read, or update their own `/users/{userId}` profile. Any email domain is permitted (no `@act.edu.in` restriction).
3. No user may read, list, update, or delete another user's profile (strict PII isolation).
4. `list` queries on `/users` are completely denied to prevent email enumeration or scraping.
5. `userId`, `email`, and `createdAt` are immutable after document creation.
6. No passwords, tokens, roles, or shadow fields (`isAdmin`, `role`, etc.) are allowed in `/users/{userId}`.
7. `customOccupation` is strictly required (2–80 chars) when `occupation == 'Other'`, and forbidden when `occupation != 'Other'`.
8. `createdAt` and `updatedAt` MUST match `request.time` (server timestamps).

## 2. The "Dirty Dozen" Attack Payloads (All MUST Return `PERMISSION_DENIED`)
1. **Unauthenticated read** of `/users/uid_alice` with `auth = null`.
2. **Cross-user read** of `/users/uid_bob` by `uid_alice`.
3. **Collection scraping** (`list` query on `/users`) by verified `uid_alice`.
4. **Unverified email spoof**: `email_verified: false` creating `/users/uid_alice` with `email: "alice@example.com"`.
5. **Malformed email**: `email: "not-an-email"` creating `/users/uid_alice`.
6. **Identity spoofing**: `uid_alice` creating `/users/uid_bob` or setting `data.userId = "uid_bob"`.
7. **Shadow field injection**: adding `isAdmin: true` or `role: "admin"` on create or update.
8. **Missing `customOccupation`**: `occupation: "Other"` without `customOccupation`.
9. **Unexpected `customOccupation`**: `occupation: "Student"` with `customOccupation: "Hacker"`.
10. **Client-forged timestamp**: `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
11. **Immutable field tampering**: updating `email` or `createdAt` on an existing profile.
12. **Value poisoning / resource exhaustion**: updating `fullName` to a 5,000-character string or injecting an invalid ID `a$b!c`.
