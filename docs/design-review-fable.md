# Design review of the homepage redesign (Fable, 2026-11-30)

Reviewed: branch `homepage-redesign` at `c2cd147` (the Opus build) and its design artifact. Test for every element: does it deserve to be here, and does it read as the work of a top-earning practitioner? Cuts come before additions.

## Findings, worst first

1. **Almost no real proof.** Five featured projects, one real image (the public company site). The two flagship systems were drawn diagrams labelled "Example data" and three more were "Screenshot pending" boxes. A portfolio that shows drawings of its own products reads as unfinished. Fixed: 17 real captures, all from local runs on made-up data (see `public/screens/SOURCES.md`).
2. **Monotonous rhythm.** Five spec sheets in a row with the same header, the same centred figure and the same leader-line callouts, then a four-column step row, then a two-column about. Every section had the same weight and the same shape, so nothing led. Fixed: the page now has an arc (see below).
3. **The hero showed a toy, not the product.** An animated fake email turning into a fake record, looping every 9 seconds, plus a four-cell "title block" and a grid-paper background. Three decorations and no real screen above the fold. Cut all three. The hero is now one claim and the real system in a browser frame with the warehouse phone beside it.
4. **Copy trying too hard.** Cut: "Automate the copy-paste. Keep the sign-off.", "They need the Tuesday spreadsheet to stop eating Tuesday.", "House rule: No send without a human" and "people with a truck to load, not a demo to watch". What stays is plain: what the thing is, what it refuses to do, what happens next.
5. **Callout leader lines.** Drawn lines to numbered dots looked technical at 1440 px and collapsed to a plain list on phones, so the idea only half existed. Cut. The numbered idea is now real: the click-through, where the numbers are steps in a flow.
6. **Looping and scattered motion.** Highlight sweeps, a typing effect, a stamp, a flowing dashed line, pulsing rings, all looping. Cut. Motion now: one load sequence in the hero, a fade and pan in the click-through, one hotspot pulse, a light scroll reveal. All off for reduced-motion users.
7. **A link to the internal platform's address** on the page and in the README. Removed everywhere in this branch. It is still in the git history of `main` and `portfolio-scaffold` (README); history is not rewritten.
8. **The email address was printed** under the form. Removed. The form originally opened the visitor's mail app on submit; in the 2026-12-01 pre-deploy review pass, the client-side `mailto:` assembly was removed completely so no personal email appears in client code, and the form now prepares a copyable brief until a backend is chosen.
9. **Service commitments on the page** ("a paid pilot ... is credited toward a full build", "I stay on to keep it working"). `AGENTS.md` keeps service commitments in draft until Victor approves, so they moved to `docs/copy-draft.md`.
10. **An animation library for one effect.** `motion` was loaded only to draw the leader lines. Removed; the page is CSS plus one small client component.
11. **GitHub link in the header.** The profile currently shows README-only placeholder repos. Cut until there is code worth landing on.

## What the page is now

1. Hero: one sentence at full size, then the real product (office screen and warehouse phone).
2. "Step through the work": one interactive band. Five projects as tabs, each a short click-through of real screens with a marked spot to click, arrow keys, swipe on phones.
3. Manbrella OS notes: type only, four facts.
4. Manbrella Assistant: one large statement and a close crop of a real proposal.
5. Sentinel: the one dark band, the board running off the edge.
6. Comparator PDF and ScratchPad: an uneven pair, browser frame and two phones.
7. Two slim rows: the public company site and BetterManda (planned).
8. Process: a numbered list, not four cards.
9. About: Victor's approved line at display size.
10. Contact.

One frame style (radius, shadow) for every screen. One accent colour. Light and dark themes.

## Checked

- `npm run build` passes. No console errors.
- Click-through tested at 1440 px and 375 px: hotspot click, arrow keys, step dots, tabs with arrow keys, swipe, last step. No sideways scroll at either width.
- Looked at the full page at 1440 px light, 1440 px dark and 375 px.
- Not checked: the Vercel preview itself (it needs Victor's Vercel sign-in), and real phones.

## Still open

- **Assistant chat screens.** The Assistant runs in Telegram and Gmail and has no screen of its own to run locally. What is shown is real: its proposals waiting for approval inside Manbrella OS. A Telegram capture needs the test bot and a signed-in Telegram account, which only Victor has.
- **The form has no backend.** Updated 2026-12-01: the form prepares a copyable plain-text brief instead of opening a mail app, so no personal email is embedded in client code until a form backend is chosen.
- **Left out on purpose:** the OS Friday Scorecard, Price Card, Settings, Cash and Stockroom pages (they show real business targets, limits, a staff first name or a supplier's initials in fixed text), and the ScratchPad "New note" screen (its help text has a first name in it).

## Licence for public code (Victor, 2026-11-30)

Every public repo is **all rights reserved, source visible for viewing only**. No MIT and no other reuse licence on any project, including the generic tools (Sentinel template, Comparator, ScratchPad). This replaces the earlier note that suggested MIT for the generic tools. Not applied to any repo in this job.
