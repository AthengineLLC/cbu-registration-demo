# Screen: Season payments (team management, navy)

- Who uses it: the org admin, inside Team Management, after clicking Payments
- What they are doing: checking how much the season has actually brought in,
  which teams are behind, and chasing individual balances
- What they see: four stat tiles (Players and Gross in ink, Collected in blue,
  Outstanding in red - red is always what is owed), a Revenue by Team rollup
  with an Offline count and a slim collected-percent line per team (blue while
  collecting, green at 100% - Addison prefers these lines over the pay-ring
  donuts), then a navy team block per team listing every player. Offline
  payers carry a red Offline pill, no dollar amount on it. Clicking any player
  row drops open their full transaction log - installments, retries, refunds,
  manual payments - the same drop down as the payments tab in teams.html.
- What happens after: admin retries a failed charge, refunds a payment, or
  records an offline / manual payment straight from the open log (all
  demo-functional with toasts)
- Out of scope: adjusted revenue (offline discounts) - cut deliberately;
  filters; exports; Stripe wiring

Rule from Addison (July 2026): the Offline column in the revenue-by-team
rollup only exists when the season actually accepts offline payments. A
card-only season (like the current HS program) omits the column entirely
rather than showing zeros. In teams.html this is the season's
offlineAccepted flag. The rollup's Players column is "Players | Registered"
- registered count red while it trails the roster, both plain ink once the
team is fully registered. Collected money is green, outstanding red,
everywhere on the payments screens.

Layout borrowed from the Tampa Fall 2026 revenue report Addison liked
(summary cards, revenue-by-team rollup, per-team player detail), rebuilt on
the navy design system. The beige athengine version of the same screen is
season-payments-new-look.html; this navy one is the direction Addison chose.
The page lives inside app-shell.html (SUBPAGES maps it under Team Management,
so the sidebar highlights that section). It is trying the light page canvas
from the Tampa report - body class "theme-light"; remove the class to revert
to the dark navy canvas. Data is sample data.

---

RETIRED (July 2026): this prototype was absorbed into the real Season
Payments flow inside teams.html - the rules above now live there (see the
BEN comments in that file). This page is kept in retired/ for reference.
