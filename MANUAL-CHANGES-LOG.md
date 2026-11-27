# Manual Changes Log — Stripe & Firebase Consoles

This file exists because most of what breaks on selattm.com doesn't come from
code — it comes from a click made directly in the Stripe Dashboard or the
Firebase Console that git never sees. Code changes are already recorded by
git history (`git log`). This file is the record for everything else, so
that six months from now, when something looks wrong, there's a paper trail
of *what changed outside of git, when, and why* — not just a guess.

**Rule of thumb: if you clicked something in Stripe or Firebase's own website
(not in VS Code, not a `firebase deploy`), add an entry below before you
forget what you did.** Takes 30 seconds. Newest entries at the top.

Template for a new entry:

```
## YYYY-MM-DD — [Stripe|Firebase] — short title
Who: Craig / Joseph / Claude (with Craig or Joseph's approval)
What: exactly what was clicked/changed, and where in the console
Why: the problem it was fixing, or the reason for the change
```

---

## 2026-11-28 — Stripe — Risk Assessment (SSH-RA-01) price created
Who: Joseph, in the Stripe Dashboard
What: Created price `price_1UgXRl0flJvw3UeNflDgUSIa`, $75 NZD + GST, for the Sela Skills Hub Risk Assessment course (`ssh-ra-01`).
Why: New course going on sale (commit 92faa80). Catalog synced to Firestore with `node scripts/sync-courses.js` the same day.

## 2026-11-28 — Firebase — Storage set up
Who: Joseph, Firebase Console -> Storage -> Get Started, then `firebase deploy --only storage`
What: Created the project's default Storage bucket and deployed `storage.rules`. Answered Yes when the CLI asked to grant Cloud Storage an IAM role for cross-service rules (needed because the rules check the Firestore `admins` collection).
Why: The first deploy for the Risk Assessment course (commit 92faa80) failed with "Firebase Storage has not been set up". Learner file uploads for the Risk Assessment workplace assessments and the TMP Design Practical Sign-off both need Storage, so TMP sign-off uploads can't have worked before this either.

## 2026-11-18 — Firebase — Stripe webhook secret updated (paid learners not getting access)
Who: Joseph, in Firebase Console → Extensions → Run Payments with Stripe → Reconfigure
What: Copied the signing secret (`whsec_…`) from Stripe → Workbench → Webhooks →
endpoint `we_1UAIPh0flJvw3UeNcS7oNlV3` (…/ext-firestore-stripe-payments-handleWebhookEvents)
and pasted it into the extension's "Stripe webhook secret" setting.
Why: Every webhook delivery was failing with HTTP 401 "Webhook Error: Invalid Secret",
so a payment succeeded in Stripe but no payment record was written to Firestore and the
learner got no course access. Found when Kaleb paid for ASHTAS Operative on 17 Nov
(access had been granted manually from admin.html the night before). Confirmed fixed:
a resent checkout.session.completed returned 200 OK on 18 Nov 10:02.
Follow-up: Firebase Extensions shut down 31 Mar 2027 (existing extensions keep running
but can't be reconfigured after that). Move Stripe payments (to invertase/firestore-stripe-payments
or a self-managed function kit) and Trigger Email before then. The webhook URL will likely
change and the Stripe endpoint must be updated to match.

## 2026-08-27 — Firebase — Custom domain gap identified, not yet fixed
Who: Claude (investigation only, no change made)
What: Confirmed `https://www.selattm.com` and `http://www.selattm.com` do not
resolve/connect at all, while the bare `selattm.com` (both http and https)
works correctly. This means Firebase's Hosting → "Add custom domain" has
never had the `www` variant added and verified — only the apex domain.
Why: A customer clicked a link to selattm.com's "www" form and it failed to
connect. The site's own outbound email template was fixed to point at the
working bare domain in the meantime (see git history).
**Still open**: go to Firebase Console → Hosting → Add custom domain →
`www.selattm.com`, and add the DNS record it asks for at your domain
registrar (usually a CNAME to the apex, set up to redirect). Until this is
done, anyone who types "www.selattm.com" gets a dead page.

## 2026-08-27 — Firebase — Admins added via script (not console UI)
Who: Craig, running `node scripts/add-admins.js craig@selacivil.co.nz
joseph@selacivil.co.nz` from his own PowerShell (using the service account
key, which never leaves his machine)
What: Added both emails to the `admins` Firestore collection so admin.html
recognises them as administrators.
Why: The `admins` collection is deliberately locked so it can't be written
from the browser (a compromised or buggy page can't grant itself admin
rights) — the only way in is a privileged script run with the service
account, not a console click. Logging it here anyway since it's the same
kind of "outside of git" change this file exists to track.

## 2026-08-27 — Stripe — NZ GST tax registration added
Who: Craig, in Stripe Dashboard → Settings → Tax → Registrations
What: Added a New Zealand GST registration.
Why: Checkout was calculating $0 GST despite `automatic_tax: true` being
correctly configured in code. Turned out "Include tax in prices" (a
per-price setting) is a different thing from having an actual tax
registration on file — without the registration, Stripe Tax has no
jurisdiction to calculate against, so it silently charges no tax at all.
Adding the NZ registration fixed it immediately — confirmed via a real
checkout: $495 + GST (15%, $74.25) = $569.25.

## 2026-08-2x — Stripe — Old NZGTTM Essentials price archived
Who: Craig, in Stripe Dashboard → Products → NZGTTM Essentials
What: Archived price `price_1U7sbz0flJvw3UeNHWAZ6T4N` while adjusting the
product's tax setup, and a new price `price_1UAIlw0flJvw3UeN3y87d1fd` was
created to replace it (prices in Stripe can't be edited once created, only
archived and replaced).
Why: Was trying to fix GST not applying (see above) by changing the price's
tax behaviour — didn't realise archiving breaks any checkout still pointed
at the old price ID until real customers started hitting "price is
inactive" errors.
Follow-up (in code, see git history): the site now grandfathers anyone who
already paid under the old archived price ID, so switching prices like this
again in future won't lock out existing customers.

---

*(Add new entries above this line, newest at the top.)*
