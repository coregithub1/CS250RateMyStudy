# Risk Register

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|

| AM-2 | Given that the app is built for anonymous user sessions, then there is concern that trying to implement authenthicated users would break the current infrastructure and users will no longer be able to post reviews.
 | Technical | 0.50 | 3 (Marginal) | 1 | 0.50 | Mitigate | Existing authentication and all new reviews fail | Adam Mohamed | Open |

| AM-1 | Given that Supabase is an external infrastructure service we rely on, then there is concern that a Supabase outage could cause our platform's core functionality to become unavailable. | Technical | 0.20 | 1 (Catastrophic) | 2 | 0.40 | Mitigate | Supabase PostgRest is down and denying requests | Adam Mohamed | Watching |

