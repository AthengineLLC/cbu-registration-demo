# Screen: Season payments (team management)

- Who uses it: the org admin, inside Team Management, after clicking Payments
- What they are doing: checking how much money the season has actually brought
  in, which teams are behind, and chasing individual balances
- What they see: four summary cards (Players and Gross in ink, Collected in
  blue, Outstanding in red), a Revenue by Team table with an offline count and
  a slim collected-percent bar per team (blue while collecting, green at 100%),
  then a section per team listing every player. Offline payers carry a red
  Offline pill. Clicking any player row drops open their full transaction log,
  installments, retries, refunds, and manual payments, same as the current
  team management payments drop down.
- What happens after: admin retries a failed charge, records an offline
  payment, or applies a manual payment from the open transaction log
- Out of scope: adjusted revenue (offline discounts), exports, filters beyond
  the team jump links, Stripe wiring

Layout borrowed from the Tampa Fall 2026 revenue report Addison liked: summary
cards up top, revenue-by-team rollup with line bars instead of rings, per-team
player detail beneath. Data on this page is sample data.

---

RETIRED (July 2026): the beige athengine take on this screen. Addison
chose the navy look; the format now lives in teams.html Season Payments.
