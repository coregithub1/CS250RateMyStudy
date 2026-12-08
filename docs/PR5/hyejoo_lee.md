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
- **Owner:** Hyejoo Lee
- **Response Word:** Avoid
- **Mitigation:** We build the profile page as one static page that reads the username from the URL, instead of a dynamic /u/[slug] route, and run npm run build before opening a PR.
- **Monitoring:** CI 'npm run build' fails on a PR that adds the profile page.
- **Management:** If it still fails by Dec 8, we move Public user pages to Out of scope through change control.
- **Status:** Open

### HL-2
- **Owner:** Hyejoo Lee
- **Response Word:** Mitigate
- **Mitigation:** We split the feature into small issues with one owner each and share progress in Discord every two days.
- **Monitoring:** A part of the feature still has no PR by Dec 7.
- **Management:** If that happens, the teammate with the least work left takes it over.
- **Status:** Watching

## AI Disclosure
I used Claude to draft example CTC sentences and sizes, the RMMM plans, and a draft of the Change Control section in the team report. I reviewed and edited them myself.