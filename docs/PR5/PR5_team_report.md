# Team Report

## Team Number: 3

## Teammates:
- Adam Mohamed
- Joshua Groh
- Hyejoo Lee
- Julio Miyazaqui

## Feature Scope - User Accounts
- Feature: Implement log in, sign in, and a user page that shows their reviews.
- As a user, I would like a account so that I can keep track of every review I made and allow other users to my profile and other reviews.
- PR4 feature decision: https://github.com/coregithub1/CS250RateMyStudy/blob/main/docs/PR4/PR4_team_report.md

### Acceptance Critera
- C-1: A user can successfully make an account.
- C-2: A user can successfully log in.
- C-3: Any user can see a username associated to a authenthicated user.

### In scope
- Username generation
- Public user pages
- User can register
- User can log in

### Out of scope
- Editable user page
- Custom profile pictures
- Making other study spots
- Update/Delete reviews

## Top Risks
Risk | Category | P | Impact | Exposure | Why it ranks highest
---|---|---|---|---|---
HL-1 | Technical | 0.9 | 2 | 1.8 days | A dynamic profile page will likely fail our static export build.
HL-2 | Project | 0.4 | 2 | 0.8 days | One late owner during finals week can break the Dec 10 demo.
JG-1 | Technical | 0.5 | 2 | 0.5 days | Tied with AM-2, but higher impact: the comment limit may break for logged-in users.

## Change Control
Any request that is not in our In scope list, including the Out of scope items, is a change request and is opened as a GitHub issue. The person who makes the request estimates its cost in days in the issue. The team decides in Discord, writes the decision in the issue, and only accepts it if it can be finished before Dec 10 without delaying In scope work. If it is accepted, we update the scope lists, add the issue to the board with one owner, and add any new risks to the risk register.

## Board Snapshots
![Board Screenshot](/docs/PR5/board_ss.png)

## Build Plan
- **Adam Mohamed**: I will be doing the register/log in functionality by dec 10th.
- **Joshua:** My part of the feature I will be building is having usernames show for every individual review.
- **Hyejoo:** My part of the feature I will be building is the public profile page that shows a user's reviews.