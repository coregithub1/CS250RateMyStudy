# Adam Mohamed: Team 3

## My Part
- My part included creating the navbar, the UI modal popups for log in and sign in, revamping some files to ts, fixing nextjs dynamic loading style to allow slug endpoints to exists. I also bridged log in, sign in, log out, profile generation, session persistence and updates using window.location.reload, and made sure anonymous reviews still worked with user accounts existing. My issue is https://github.com/coregithub1/CS250RateMyStudy/issues/101

## My Code
https://github.com/coregithub1/CS250RateMyStudy/pull/107

## My Tests
### Test 1: Allow log ins
- I didn't test this before so theres only an after, but a user can now register on the website.
- Acceptance Criterion: C-1 in PR5
- Test file: 
![After](screenshots/adam_mohamed_test_after.png)

## Full suite
![Suite](screenshots/adam_mohamed_test_suite.png)
![Suite 2](screenshots/adam_mohamed_test_suite_part2.png)

## My Risk
- Risk ID: AM-2
- Triggered: No
- What I Did: Manually cheked if anonymous sesisons where still created and worked. I did this by removing session in local storage and logging out multiple times and each time both variations conitnued to post reviews for either anonymous accounts or authenthicated accounts..
- Final Status: Closed

# AI Disclosure
Besides google search AI to help with constant node module issues ( debugging ), nothing else was generated