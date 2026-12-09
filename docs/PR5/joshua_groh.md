# Joshua Groh

## Individual Risks

### Risk 1 CTC JG-1

Given that the current fix for comment limits is built on the anonymous user structure in mind, there is concern that authenticated users will break the limit.

- **Category:** Technical
- **Probability:** 50% (.5)
- **Impact:** 2 - Critical
- **Cost:** 2 day
- **Exposure:** 0.5 * 2 = 1 day

### Risk 2 CTC

Given that reviews cannot be updated or deleted, there is concern that a user will be unable to revise or add up-to-date reviews of a spot.

- **Category:** Business
- **Probability:** 30% (0.3)
- **Impact:** 3 - Marginal
- **Cost:** 1 day
- **Exposure:** 0.3 * 1 = 0.3 days

## RMMM

Above the cutoff:
JG-1, Owner: Joshua Groh

- **Response Word:** Mitigate
- **Mitigation:** For now, we implement the user feature as planned.
- **Monitoring:** We test comment limits at every step of the user feature implementation, checking to see if it has broken or not.
- **Management:** If limits do break, we will implement a new fix that is geared towards limits with authenticated users.
- **Status:** Watching