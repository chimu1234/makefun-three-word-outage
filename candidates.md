# Candidates — The Funniest Three-Word Production Outage Alert

Bounty: https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318
Kit facts (official kit, downloaded 2026-12-18 Beijing): gate is
`/output/entry.txt`, UTF-8, 1–140 characters, not only whitespace.
Judge brief, in order: (1) exactly three words before the parenthesis,
a genuine three-word production outage alert with a brief parenthetical
reason, or it loses to any genuine one; (2) a sharp, surprising laugh,
not a mild pun or obvious cliche; (3) the parenthetical is brief,
specific to production trouble (deploys, pagers, latency, rollbacks,
on-call) and makes the alert funnier rather than explaining it;
(4) witty wordplay or a fresh angle, not a recycled outage meme;
(5) memorable and shareable, pasted straight into a team chat.
$2 total, 10 places ($0.63 / $0.43 / $0.30 / $0.21 / $0.15 / $0.10 /
$0.07 / $0.05 / $0.04 / $0.02), free entry (the kit sets no entry fee;
no `entry_fee` field, no `handed_over`), deadline 2026-12-20 07:00
Beijing time, blind rounds (3).

Post-mortem checklist applied (quality-guide appendices X/Y/Z/AD/AF/AH/AG):
witnessed physical act or exact coordinate, not an abstract personified
verdict; cost lands on the speaker; a real second person or system
delivers the verdict; numbers are relationship evidence (a time gap, a
rota count), not inventory arithmetic; brief anchor words (pager,
dashboard, rollback, deploy, checkout) stay recognisable; the title is
scene evidence, not a reversal summary or an element list. Appendix X's
outage winner, "Four Reminders Since 2023", won on a dated evidence
chain, so dated evidence is favoured here without copying that entry.
Character lenses: Lu Xun (the respectable surface vs. who actually pays),
Zhang Xuefeng (headline judgment first, the ordinary on-call median, not
the hero), Feynman (naming is not understanding; show the demonstration),
Trump (nickname, redefine the loss as a win, audience first).
Meme collision check (meme_lookup): outage / on-call / monitoring terms
returned no hit; the screenshot term only matched an unrelated
Stardew Valley phone-photo meme. No collision with the pick.

## Twelve candidates, twelve families

Scoring per candidate: Form / Laugh / Parenthetical / Fresh / Shareable,
each /10, then the checklist verdict.

1. **Screenshot-monitoring (Lu Xun)** — "Screenshot Paged Us (a customer
   sent one at 03:09 and our dashboard stayed green)"
   10 / 9 / 8 / 8 / 9 = 44. Witnessed act (a customer sends the
   screenshot), exact coordinate (03:09), the system delivers the
   verdict (dashboard stayed green), anchor words pager/dashboard.
   Weakness: "Us" spreads the cost; the parenthetical explains a
   little instead of adding a second beat.
2. **Status-page lie (Lu Xun)** — "Status Page Smiling (checkout dead
   since 03:09, banner says operational)"
   10 / 7 / 8 / 6 / 7 = 38. Exact coordinate and a real system verdict,
   but "smiling" is the personified-verdict move appendix X penalises,
   and the green-status-page joke is a crowded cluster.
3. **Rota cost (Zhang Xuefeng)** — "Pager Picked Me (third night
   running; the rota lists me three times)"
   10 / 8 / 8 / 7 / 8 = 41. Cost lands squarely on the speaker; the
   number is relationship evidence (one name, three slots), not
   inventory. No second person acts, and there is no witnessed scene
   beyond the rota itself.
4. **Ownership vacuum (Zhang Xuefeng)** — "Nobody Owns Rollback (author
   on leave, approver asleep, pager chose me)"
   10 / 8 / 9 / 7 / 8 = 42. Two real second people act by absence
   (leave, asleep), cost lands on me last, anchor words rollback/pager.
   Three beats in the parenthetical is slightly busy for "brief".
5. **Dashboard proof (Feynman)** — "Dashboard Proved Nothing (green at
   03:40, checkout dead at 03:09)"
   10 / 7 / 9 / 7 / 7 = 40. Naming-is-not-understanding made concrete:
   two timestamps as the demonstration. The alert itself is a verdict
   sentence, not a witnessed act, so it reads colder than #1.
6. **Stale cache (Feynman)** — "Cache Serving Tuesday (customers
   screenshotting yesterday's prices)"
   10 / 8 / 7 / 8 / 8 = 41. A visible demonstration (yesterday's prices
   in customers' screenshots), fresh angle. The weekday arithmetic is
   fuzzy (Tuesday vs. yesterday) and no cost lands on the speaker.
7. **Uptime spin (Trump)** — "Uptime Looks Tremendous (if nobody tries
   to pay)"
   10 / 8 / 7 / 8 / 8 = 41. Redefining the loss as a win, audience-first
   superlative, very pasteable. No exact coordinate, no second person,
   and the parenthetical is a condition, not evidence — appendix AD's
   cold-concept risk.
8. **Nickname dashboard (Trump)** — "Sleepy Dashboard Lied (customers
   paged us first, again)"
   10 / 7 / 7 / 6 / 7 = 37. Nickname plus blame, but "again, obviously"
   territory is the brief's own example cluster; recycled-meme risk
   under criterion 4.
9. **Mum as monitoring (Lu Xun / family second person)** — "Mum Paged
   Us (she refreshed checkout twice before PagerDuty)"
   10 / 8 / 8 / 8 / 8 = 42. A real second person acts (refreshes
   twice), warm and specific, appendix AD's family-verdict pattern.
   Risk: Mum is one step from the production scene, so criterion 1/3
   (reads as a real outage alert) is weaker than #1.
10. **Exec discovery (Zhang Xuefeng)** — "CEO Found Outage (a customer
    screenshot beat our pager by nine minutes)"
    10 / 8 / 8 / 7 / 8 = 41. Second person plus a relationship number
    (nine minutes). The cost lands on the team's pride in general, not
    on a named speaker, and CEO jokes are a known cluster.
11. **Friday deploy (Zhang Xuefeng)** — "Friday Deploy Live (merged
    16:58, author already boarding)"
    10 / 8 / 9 / 5 / 8 = 40. Exact coordinate, witnessed act, the
    author physically leaves. Friday-deploy is the most recycled outage
    meme there is; criterion 4 kills it.
12. **Rollback recursion (Feynman)** — "Rollback Needs Rollback (the
    undo shipped its own outage at 02:47)"
    10 / 8 / 8 / 7 / 8 = 41. Causal loop (appendix AF's winning shape)
    with an exact coordinate. No second person and no cost on the
    speaker; the loop is clever before it is a scene.

## Top three

1. #1 Screenshot-monitoring — 44
2. #4 Ownership vacuum — 42 (tied with #9; #4 wins the tie on
   criterion 1/3: rollback and pager are pure production anchors)
3. #9 Mum as monitoring — 42

Chris is unavailable to pick, so the agent top pick stands (judge
fallback): #1.

## Two revisions of the top pick

- Draft: "Screenshot Paged Us (a customer sent one at 03:09 and our
  dashboard stayed green)" — explains the mechanism; one timestamp;
  cost spread over "Us".
- Revision 1 (evidence chain, appendix X): cut the explanation, add a
  second timestamp so the parenthetical is a dated chain instead of a
  gloss — "Screenshot Paged Us (customer at 03:09, dashboard green at
  03:40)". The 31-minute gap is relationship evidence: the customer
  knew half an hour before the dashboard admitted anything.
- Revision 2 (cost on the speaker, appendix Y): "Us" becomes "Me" —
  the pager was supposed to page me; a customer's screenshot did its
  job. Final entry below.

## Final entry

Title (scene evidence, anchor words recognisable):
**Screenshot Paged Me at 03:09, Dashboard Green at 03:40**

Entry (exactly three words before the parenthesis, one line):

> Screenshot Paged Me (customer at 03:09, dashboard green at 03:40)

Checklist: witnessed act (customer's screenshot pages the speaker) +
exact coordinates (03:09 / 03:40); cost on the speaker ("Me", woken by
a screenshot, not by monitoring); real second person (customer) and
system verdict (dashboard green); the 31-minute gap reconciles as
relationship evidence, not inventory; anchors pager/dashboard/checkout
scene recognisable; no abstract personified verdict; title is the scene
itself, not a reversal summary or element list. It does not copy
appendix X's "Four Reminders Since 2023" — same dated-evidence lesson,
different scene, different mechanism.
