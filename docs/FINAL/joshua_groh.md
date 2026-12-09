# Joshua Groh: Team 3


## My Part

My part is visually linking usernames to reviews so that they appear on the listed reviews for everyone. I also fixed my comment limits risk, so now comment limits are specifically linked to users as opposed to the browser (Risk JG-1 from PR5).

## My Code
https://github.com/coregithub1/CS250RateMyStudy/pull/108


## My Tests
### Test 1: Usernames appear on reviews
![Test-1-after](screenshots/joshua_groh_test_after.png)
tests\usernames.test.ts



### Test 2: There is a working comment limit for users
![Test-2-after](screenshots/joshua_groh_test_after.png)
tests\limit.test.ts

### Full Suite
Nothing is broken upon testing all tests
![Full-Suite](screenshots/joshua_groh_full_suite.png)


### My Risk
From PR5, the JG-1 risk became an issue. This was comment limits breaking upon the new user system. I rewrote the code to specifically take user review counts as opposed to local browser counts. This resolved the issue. No longer a risk/issue.


## AI Disclosure
used AI for help with writing tests and learning vitest functions