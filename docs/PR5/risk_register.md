# Risk Register

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| JG-1 | Given that the current fix for comment limits is built on the anonymous user structure in mind, there is concern that authenticated users will break the limit. | Technical | 0.50 | 2 (Critical) | 1 | 0.50 | Mitigate | Fix using local browser limit no longer works for authenticated users | Joshua Groh | Watching |
| AM-2 | Given that the app is built for anonymous user sessions, then there is concern that trying to implement authenthicated users would break the current infrastructure and users will no longer be able to post reviews. | Technical | 0.50 | 3 (Marginal) | 1 | 0.50 | Mitigate | Existing authentication and all new reviews fail | Adam Mohamed | Watching |
| AM-1 | Given that Supabase is an external infrastructure service we rely on, then there is concern that a Supabase outage could cause our platform's core functionality to become unavailable. | Technical | 0.20 | 1 (Catastrophic) | 2 | 0.40 | Mitigate | Supabase PostgRest is down and denying requests | Adam Mohamed | Watching |
| JG-2 | Given that reviews cannot be updated or deleted, there is concern that a user will be unable to revise or add up-to-date reviews of a spot. | Business | 0.30 | 3 (Marginal) | 1 | 0.30 | Accept | Comment limit conflicts with lack of update/delete review feature | Joshua Groh | Watching |


