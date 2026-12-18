# Screen: Jersey Management (the lead organization and an affiliate)

## Addison's words, 2026-12-17

"The league org should have jerseys where they put each individual piece in."

"We should have an item list, and then we should be able to create packages from the
jerseys ... Tier 1 package will be pieces A, B, C, D. Tier 2 will be A, B, C, D, E, F,
but I can choose what I want at each tier in each package."

"From an affiliate standpoint, when I sign in, I now want jersey management within my
menu. And in jersey management, I want to be able to either select packages ... And then
I also want a button that says, create your own package."

"On the host organization side, have a button that says, do you want to allow affiliates
to customize their own packages? And if that's clicked yes, then the customized package
is also there on the affiliate level ... It shows the prices and everything, and it'll
show what the cost of the jersey package is going to be ... each affiliate will still be
able to choose a tiered package if they wished."

"We're going to focus on the jersey part." Fan gear comes later.

- Who uses it: an organizational director (the lead organization), and an affiliate
  director for their own affiliate. Mostly on a computer or an iPad.
- What they are doing: the lead organization lists its pieces and builds named packages.
  An affiliate chooses one or more of them, or builds its own when that is allowed.
- What they see: the lead organization has Item List, Packages and Fan Gear. An affiliate
  has the packages with every piece, size range, price and the package cost.
- What happens after: season setup's Jersey step offers the packages the affiliate chose.
- Out of scope: what families see at registration, fan gear, uniform orders, paying the
  vendor, and editing or removing an item in the Item List (the app's library has both).

"Can an affiliate make a package, or better yet the option to make multiple packages,
and then on the season registration form can we add a package to all teams, and then also
be able to add different packages per team and or division."

## The season's Jersey step (third view in the mockup)

- One pick, **Package for all teams**, from the packages the affiliate chose or made.
- A tick box opens a row for every division and team. A team follows its division, and a
  division follows the season, until it is given its own package. This is the same order
  the app already uses for per-team jersey links.
- Each row shows the package cost that applies to it. A change saves as it is made.

"The org sets the price of the package and items only. The package will be the price of
each item. This money goes to the head org just like the app fee. So that needs to be in
the registration player side of the wizard as well."

## What a family sees (fourth view in the mockup)

- Their team's package, each piece with its price and a size to pick. Every size is needed.
- The package price, paid with the first payment, and its own line in the price summary.

## Money (his ruling, 2026-12-17; the build is Ben's call)

- Only the lead organization sets item prices. A package's price is the total of its
  items. An affiliate cannot change either, on its own packages too.
- Jersey money is paid to the lead organization, like the club dues, not to the affiliate.
  Today it lands in the affiliate's bank with the season fee (`three-way-split.ts`, slice A).
- "They cannot pay this offline. This has to be paid immediately." A pay offline family
  still pays the jersey package by card at signup. Today the app puts jerseys on the check.
- "If a family is refunded they do not get their jersey package back unless it is an early
  refund before we order the jerseys."
- Not ruled yet: what an item price change does to a season that is already open, and what
  marks the jerseys as ordered (Uniform Orders has an Ordered tick box per player).

## How it behaves

- Package price is the sum of its pieces' prices. Nobody types it. Editing an item's
  price changes every package that holds it.
- One Yes or No question covers every affiliate, not one approval each (his words: "I
  don't think we would have to approve at each affiliate").
- A package an affiliate makes is chosen for it right away. The lead organization can see
  it and cannot edit it. Other affiliates never see it.

## My assumptions, not his rulings

- Turning the question back to No hides Create, Edit and Delete for affiliates. Packages
  they already made stay, so no season loses its jerseys.
- An affiliate that stops using a package it had put on a division or team: that row goes
  back to following the one above it.
- Deleting a package asks once and does not yet say what happens to a season using it.

## The family's jersey steps in the app today (read from the code, 2026-12-17)

Season order: Player Info, Waivers, Jersey Package, Jersey Sizing, Payment, Confirmation.

1. Jersey Package: photos of every piece and one package price. A tick box, "Add the
   package to my registration" (so the package is optional today). Once ticked, "Add a
   second full package". Then extra gear, each with a tick box, and "Gear so far".
2. Jersey Sizing: a size for each piece, spares ("Need a spare of anything?"), a "Your
   order" recap, and a required tick box, "These sizes are correct". Changing a size
   unticks it. Or "I will send sizes later", which warns first if extras would be dropped.
3. Payment: jerseys ride the first payment, never spread over a plan.

## His answers, 2026-12-17 (in the mockup)

"When an affiliate makes a jersey package during their wizard one of the questions can be
if the package is mandatory or optional."

"I would put you can change sizes later (only if they can go back after everything is over
and change their jersey package sizes, maybe that can be on their registration or a button
on their registration section when they are completed and in their own dashboard."

- The season's Jersey step asks **Is the jersey package required?** Required: every
  player gets it and pays at signup, with no tick box for the family. Optional: the family
  ticks "Add the package to my registration".
- "I will send sizes later" is gone. Every size is picked and "These sizes are correct"
  is ticked before a family can continue. A changed size unticks it.
- The family is told "You can change sizes later from your registration, until the
  jerseys are ordered."
- **Change Jersey Sizes** on the family's finished registration (their own dashboard,
  the player's page). They pick again, tick "These sizes are correct", Save Sizes.
- Once the club orders the jerseys the button goes, the registration reads "Jerseys
  ordered", and the family is told to contact the affiliate. This also answers issue 426.

## What is paid in the first payment (his ruling, 2026-12-17)

"Anything that's ordered past the season fee, remember, any jerseys the CBU app or extra
apparel pieces goes into the initial payment, even if they choose to pay offline, they
have to pay that immediately, which also includes the down payment."

- Paid right away, in the first payment, never spread over a plan and never on a check:
  the jersey package, the app fee, and any extra apparel.
- The down payment is in that first payment too.
- This holds for a pay offline family as well.
- Today's app: on a plan, jerseys already ride the first payment. For pay offline, only
  the organizational fee is paid by card at signup, and jerseys go on the check. That
  second part has to change. Money path, so Ben rules on it.
- His answer on pay offline, same day: "Anything pay offline always pays the downpayment,
  the app fee, and any jersey or extra apparel with. The only payment that can be made
  offline is whatever the season fee is minus the down payment."
- So a pay offline family pays by card at signup: the down payment, the app fee, the
  jersey package and any extra apparel. Offline (check or cash): the season fee less the
  down payment, and nothing else.

## The season drop-down and Customize (his ask, 2026-12-17)

"Can there be another option in there that says customize in case they don't go to the
Jersey management first ... they go through that Jersey management process of customizing
what they want in their package, and then they label it, and then it saves as a new kind
of package."

- Every package drop-down in the season's Jersey step (all teams, each division, each
  team) lists the lead organization's packages, then "Packages you made", each with its
  price. The affiliate does not have to visit Jersey Management first.
- Picking a lead organization package there also marks it Chosen in Jersey Management.
- Last option: **Customize: create your own package**. It opens the same package builder
  inside the step. They name it, tick pieces, Save Package. The new package is picked
  for that spot and is saved to Jersey Management.
- Customize only shows when the lead organization answered Yes to "Let affiliates create
  their own packages?". That is his earlier rule, kept.

## My assumptions on the above, not his rulings

- Sizes lock when the jerseys are ordered. He set that line for refunds; I used the same
  one for size changes. In the app that would be Uniform Orders' Ordered tick.
- Required or optional is one answer for the season, not one per division or team.
- A size change tells the affiliate (the banner says so). How is not designed.
- The second full package and the spare pieces the app offers today are not in the mockup.

## What the app has today (for Ben)

- `/admin/gear`, "Apparel Management", organizational directors only. It holds the piece
  library (`GearItem`), fan gear and the jersey link. There is no saved package: each
  season's Jersey step picks pieces one at a time into `Season.gearPackage`.
- An affiliate director sees the Jersey step read only (`authorizeGearLibraryWrite`).
- New: saved packages with an owner, the organization's Yes or No, which packages an
  affiliate chose, and affiliate access. That needs the database, so Ben decides its shape.
- A season with signups keeps its frozen jersey package. A package edited later must not
  change it.
- The mockup calls the page Jersey Management for both. The app's menu says Apparel
  Management for the lead organization today.
