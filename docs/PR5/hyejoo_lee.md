# Hyejoo Lee

## Individual Risks

### Risk CTC HL-1
Given that the inherited Next.js app is built as a static export for GitHub Pages and CI runs 'npm run build' on every pull request, then there is concern that the new '/u/[slug]' profile page will fail to build.
- **Category:** Technical
- **Probability:** 0.9 (90%)
- **Impact:** 2 — Critical
- **Cost:** 2 days
- **Exposure:** 0.9 × 2 = 1.8 days

### Risk CTC HL-2
Given that the feature has to be built between Dec 3 and Dec 10, the same week as finals and our final presentation, and each part of the feature has only one owner, then there is concern that if one owner falls behind, their part will be missing and the demo on Dec 10 will not work end to end.
- **Category:** Project
- **Probability:** 0.4 (40%)
- **Impact:** 2 — Critical
- **Cost:** 2 days
- **Exposure:** 0.4 × 2 = 0.8 days

## RMMM

### HL-1
- **Response:** Avoid
- **Mitigation:** Build the profile page as one static page that reads the username from the URL (for example /u/?name=...) and loads that user's reviews from Supabase in the browser, instead of a dynamic /u/[slug] route. Run npm run build locally before opening the pull request.
- **Monitoring:** CI 'npm run build' fails on a pull request that adds the profile page.
- **Management:** If the page still cannot build by Dec 8, we move Public user pages to Out of scope through our change control process and demo sign up, log in, and usernames instead.
- **Status:** Open

### HL-2
- **Response:** Mitigate
- **Mitigation:** Split the feature into small GitHub issues with one owner each, open pull requests early, and post a short progress update in Discord every two days.
- **Monitoring:** A part of the feature still has no pull request by Dec 7.
- **Management:** On Dec 7, the teammate with the least remaining work takes over the missing part. If it still cannot be finished, we remove it through change control and demo the parts that work.
- **Status:** Watching

## AI Disclosure
I used Claude to draft example CTC sentences and sizes. I reviewed and edited them myself.