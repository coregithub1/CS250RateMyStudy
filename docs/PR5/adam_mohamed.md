
# Adam Mohamed

## Individual Risks

### Risk CTC AM-1
Given that Supabase is an external infrastructure service we rely on, then there is concern that a Supabase outage could cause our platform's core functionality to become unavailable.
- **Category:** Technical
- **Probability:** 0.2 (20%)
- **Impact:** 1 — Catastrophic
- **Cost:** 2 days
- **Exposure:** 0.2 × 2 = 0.4 days

### Risk CTC AM-2
Given that the app is built for anonymous user sessions, then there is concern that trying to implement authenthicated users would break the current infrastructure.
- **Category:** Technical
- **Probability:** 0.5 (50%)
- **Impact:** 3 — Marginal
- **Cost:** 1 days
- **Exposure:** 0.5 × 1 = 0.5 days

## RMMMM - AM2 - Response: Mitigate - Owner: Adam Mohamed - Status: Watching
### Mitigation
- For now I will check how the existing RLS policies are setup, and how the code creates an anonymous session before submitting a review.
### Monitoring
- I will monitor if anonymous submissions no longer are working once real user accoutns are created. The trigger is if either authenthicated accounts can't submit reviews or anonymous sessions are no longer being provided.
### Managment
- If real user submissions breaks the current architecture, I will use logs and error messages to figure out where in the code is it no longer creating anonymous sessions for users. If needed, I will also rollback to a previous workign state of the application to work further on the new feature in a controlled private development session.

AI Discoslure: I used GPT to crunch the supabase yearly failure rates into a functional probability value I can insert here for CTC AM-1