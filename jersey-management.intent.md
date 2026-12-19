# Screen: Jersey Management (the lead organization and an affiliate)

## Read this first: where it stands (2026-12-17)

This file is in the order Addison said things, so later sections replace earlier ones.
The current model, all of it in the mockup:

- **Lead organization tabs:** Item List, Packages, Extra Gear, Who Handles Jerseys.
- **Who handles jerseys** is a lead organization setting with special cases per affiliate.
  Three ways: lead organization handles, affiliate handles, full jersey autonomy. Who is
  paid, who sets prices and who sets shipping follow from it. See "His clarified model".
- **Ship or hand out** is always the affiliate's pick on the season. Families enter an
  address when the season ships.
- **Extra gear** is store style: one item, several colors, a picture per color.
- **Family:** sizes on cards, "These sizes are correct", Change Jersey Sizes later until
  the jerseys are ordered.
- **Money that does not change with the setting:** jerseys, extra gear, the app fee and
  the down payment are in the first payment, never offline; no jersey refund once the
  jerseys are ordered.
- **The season's Jersey step (changed 2026-12-18):** it opens with one question, "Do
  different teams get different jersey packages?" No: one package for the season. Yes: a
  list of teams, each with its own package pick. Extra gear is never the affiliate's
  choice. See "Season setup, kept simple" at the end of this file.
- **Ben's rulings are in (2026-12-18, decision issue 747):** yes to the three ways plus
  special cases, built in parts. Part 1 is saved packages, picking one on the season, size
  cards, changing sizes until ordered, and color options. Paying the lead organization is
  its own later money change. Full autonomy waits until a club asks for it.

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
- What they see: the lead organization has Item List, Packages and Fan Gear (now Extra
  Gear, plus Who Handles Jerseys). An affiliate
  has the packages with every piece, size range, price and the package cost.
- What happens after: season setup's Jersey step offers the packages the affiliate chose.
- Out of scope at first (families and extra gear were added later, see below): what
  families see at registration, fan gear, uniform orders, paying the vendor, and editing or removing an item in the Item List (the app's library has both).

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

The first two points were his first answer. They now hold only when the lead
organization handles jerseys. See "His clarified model" further down.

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

## Who handles jerseys, special cases, and shipping (his rulings, 2026-12-17; in the mockup)

"Shipping goes to top org. It depends on what a club chooses with jerseys whether they
want to ship or hand out. ... Maybe the host org can choose whether they want jersey money
and shipping to go to affiliates because they are handling. Or whether the lead org
handles it all."

"I think we should have a master answer for the whole org. But be able to override and
say maybe affiliate A handles theirs on their own. So we need an ability to have special
circumstances. If an affiliate handles their own jerseys then all the money for jerseys
and shipping goes to the affiliate."

"The affiliate chooses that always [ship or hand out]. ... If an affiliate chooses to hand
out their jerseys, we will buy the jerseys as CBU, and then it will go to the affiliate
director's door and they will need to sort and get them out. Most will not choose this.
But CBU will take all the jersey money."

"I would say affiliate has ability to change prices." "Most of the time the main org will
handle everything. But sometimes orgs aren't very organized so an affiliate may want to
make their own jersey packages. Maybe there is a button in the main org side where it
allows affiliates to make their own jerseys as they don't require a certain look."

### His clarified model, later the same day (this is the one in the mockup)

"The lead org has the option to pick how jerseys are handled. They are either handled by
the lead org or by the affiliate. If it's lead org ... all jersey and shipping goes to
main org. If an affiliate chooses to hand out jerseys, no shipping is charged to the
families. Affiliates can still choose to have items shipped to their families or to hand
them out. But they don't have the ability to choose shipping costs. If we choose handled
by each affiliate the jersey money goes to the affiliate and it has the ability to choose
shipping. This option the affiliate can choose any of the host org's jersey items and or
packages that are pre made."

"Then there's a different question. Which is can an affiliate make their own jerseys and
have full autonomy with them. We can call this affiliate full jersey autonomy ... If that
is yes then an affiliate chooses everything with jerseys. Such as price. Shipping if
needed ... giving the affiliate the ability to add as many items as they want to their
management section ... The affiliate can still choose to use items in the main org section
too to build packages. This option has to come with some sort of disclaimer to the main
org that if the affiliate has full autonomy that means they run their own jerseys and
store and the main org doesn't collect that money or shipping or has a say in what they
wear."

Three ways jerseys can run for an affiliate:

| | Lead organization handles | Affiliate handles | Full jersey autonomy |
|---|---|---|---|
| Jersey and shipping money | lead organization | affiliate | affiliate |
| Shipping fee set by | lead organization | affiliate | affiliate |
| Ship or hand out | affiliate picks | affiliate picks | affiliate picks |
| Prices | lead organization | lead organization (my reading) | affiliate |
| Pieces | lead organization's | lead organization's | its own, plus the lead organization's |
| Packages | chooses, builds only if allowed | chooses or builds | chooses or builds |

In the mockup, lead organization tab **Who Handles Jerseys**:

- Question 1, **Who handles jerseys?** Sample Club, or Each Affiliate. The lead
  organization's shipping fee per player sits under it.
- Question 2, **Give affiliates full jersey autonomy?** Yes or No. Yes first shows the
  disclaimer inline ("... runs its own jerseys and store. Sample Club is not paid the
  jersey or shipping money and has no say in what they wear.") with Give Full Autonomy
  and Cancel.
- **Special Cases**: any one affiliate can be set differently from everyone else (his
  earlier ruling). Giving one affiliate full autonomy shows the same disclaimer.
- Affiliate with full autonomy: a **Your Items** section (Change Price on a lead
  organization piece, + Add Item for its own pieces with a picture).
- Season Jersey step: Ship To Each Family or Hand Out, always the affiliate's pick. Its
  own shipping fee box shows only when the affiliate is paid.
- Family: Shipping Address block and a Shipping line when the season ships.

He confirmed, same day: yes, "affiliate handles" without full autonomy keeps the lead
organization's prices; yes, full autonomy can go to everyone or to one affiliate; yes,
with full autonomy "they can make extra gear on their own if they wish".

"If full autonomy is clicked it needs to warn org first just in case it miss clicked. If
we click affiliate handles I think there should be an explanation of what that covers.
Same thing if chosen with the org. Just so people are 100% sure what's going on."

- Every change on this tab (question 1, question 2, or a special case) opens an inline
  panel first: who it is for, what that way covers in plain points, then Confirm (Give
  Full Autonomy for autonomy) and Cancel. Nothing saves until Confirm.
- A key under Special Cases always shows the three ways and what each covers.
- Special case drop-down lists: Same as everyone, then the two ways that are not the
  organization's own answer.
- Full autonomy affiliate: a **Your Extra Gear** section with + Add Extra Gear (colors
  and pictures, same form). Its families see the lead organization's extra gear and its
  own. The lead organization does not see the affiliate's.

My assumptions, not his rulings: one flat shipping fee per player; the family cannot
change the address after registering; under full autonomy the lead organization's extra
gear is still offered to that affiliate's families.

## Extra gear, store style with colors (his ask, 2026-12-17)

"For extra gear I almost want a store style option ... instead of having different pieces
I can list different colors for the option as a picker. It would also be nice to add a
picture for a different color. So each option I can attach a picture to it ... I would
put a navy, powder, and white dry fit. I would then want to attach an image to each color
so if they select it that's the color that shows in the picture."

- Lead organization, Extra Gear tab (the mockup's old Fan Gear tab): one card per item.
  Dry Fit is ONE item with three colors, not three items.
- The item form has a **Colors** list. Each color has a name and its own picture
  (Add Photo / Change Photo / Remove), and + Add Color. An item with no colors keeps one
  picture of its own.
- The card has a color picker. Pressing a color shows that color's picture.
- Family, registering: an Extra Gear section under the jersey cards. Same card with the
  color picker, a size, and Add To Order. A family can add the same item twice in
  different colors or sizes. Added lines list the picture, color, size, price, Remove.
- Extra gear shows on the confirmation and the dashboard as the same cards (color under
  the name), and in the price lines and the total.
- Adding or removing extra gear unticks "These sizes are correct".

My assumptions, not his rulings: every extra gear item is offered on every season (today
the season picks which add-ons to offer); one price per item whatever the color; a family
cannot change extra gear after registering; no Delete on an item in the mockup (the app
has one). A color with no picture shows "No photo". Not built in the app: today each
color is its own item (Dry Fit - Navy, Dry Fit - Powder), so colors need the database.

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

## Season setup, kept simple (Addison, 2026-12-18)

He ran season setup in the live app as an affiliate and sent what the Jersey step needs.

"The first thing that needs to be done is a question that asks basically if different
teams get different types of jersey packages. For instance ... we have 3 different packages
that come with different jerseys. A national, scout and united package. We would connect
the package to each team. (Reminder that all of this will need to be connected to the
registration as well). If I say we have different packages for team types, it would give a
list of our teams where we can select a pre made package created by the org. If an org
allows an affiliate to make a custom package ... the affiliate can choose their custom
package or make one."

"All fan gear or extra gear that isn't in the jersey package is always offered to families.
We do not want the affiliates to choose to do that. The main org makes that decision. These
are upsells and should always be on there. Parents should always be able to order extra
pieces in the jersey package. This extra gear is different."

"Most of the time the main org will do all the heavy lifting with organizing gear for the
affiliates and make packages so the affiliates only have to select which package they wish
to use. I just want the create a season process super simple for affiliates."

What the mockup's season view now does:

- **First question:** "Do different teams get different jersey packages?" with two
  answers, No, One Package and Yes, By Team.
- **No:** one pick, Package for all teams.
- **Yes:** a list of the season's teams under their division names, one package pick per
  team. Every team starts on the season's package so nothing is lost, and a line counts the
  teams that still need one. Division rows no longer have a pick of their own. This
  replaces the tick box "Use a different package for some divisions or teams".
- **The pick** lists the lead organization's packages, then packages the affiliate made,
  then "Customize: create your own package" when the lead organization allows it.
- **Always Offered To Families** (read only): the lead organization's extra gear, and a
  spare of any piece in the team's package. The affiliate has nothing to choose there.
- The sample packages are now United, Scout and National, his example.

What this means for the app's step today (`SeasonGearPackageStep`):

- "Add a package piece from the library" and the per-program price box go away for an
  affiliate. It picks a saved package instead of building one from pieces.
- "Extras families can buy", "Load all extra gear" and "Offer this" go away. Every season
  offers the lead organization's whole extra gear list.
- The app's "Need a spare of anything?" stays on the family side.
- A team's package reaches its families through the registration, the way a team's price
  does. Today a team's pieces follow its program tag.

My assumptions, not his rulings:

- A team with no package picked gets no jersey package, and the step says how many teams
  are still missing one. It does not block saving.
- With full jersey autonomy an affiliate can still add its own extra gear (his Dec 17
  words). What changed is that it cannot switch the lead organization's extra gear off.
- This also answers Sally's third note on issue 747 (affiliates pick packages twice): the
  season pick is the one that matters. Choosing in Jersey Management first is optional.

## One switch, and where extra gear money goes (Addison, 2026-12-18)

His answers to Ben's question and Sally's notes on decision issue 747.

- **Extra gear under an affiliate that runs its own jerseys:** "Goes to affiliate." When an
  affiliate is paid the jersey money (affiliate handles, or full jersey autonomy), extra
  gear its families buy is paid to the affiliate too, the lead organization's items
  included.
- **One switch, not two:** "Yes. Keep it as one. But make sure when affiliate is selected
  that warning message we made for autonomy appears so the main org knows where it goes."
  The Packages tab no longer asks "Let affiliates create their own packages?". Making
  packages follows the Who Handles Jerseys answers: an affiliate that handles jerseys
  builds from the lead organization's items, and one with full jersey autonomy builds from
  its own.
- **The warning:** picking Each Affiliate, giving full jersey autonomy, or setting either
  for one affiliate under Special Cases opens the confirm box with a line that starts
  "Where the money goes:" and says jersey, shipping and extra gear money is paid to the
  affiliate, not the lead organization. Nothing is saved until Confirm.
- This replaces "One Yes or No question covers every affiliate" under "How it behaves" and
  the first of "My assumptions" above.

My reading, not his words: with the lead organization handling jerseys, an affiliate only
picks from the lead organization's packages and cannot make its own.
- **Where the questions live, and the name (his answer, same day):** "Keep in a tab in
  jersey management." And: "Maybe instead of who handles. It should say who handles and
  receives the jersey money? That would be better." The tab is now Who Handles And
  Receives Jersey Money, and its first question reads "Who handles jerseys and receives
  the jersey money?". Earlier sections of this file still say Who Handles Jerseys.

## Two rulings that were open (Addison, 2026-12-18, answered on a question card)

- **A team with no package picked:** allowed, with a warning. That team's families get no
  jersey package. The step shows how many teams still need one and lets the director
  continue. This was listed under my assumptions above; it is now his ruling.
- **The price box on the season's Jersey step:** only with full jersey autonomy. The lead
  organization sets prices, and an affiliate types its own package price only when it has
  full jersey autonomy.

## Jersey Item Library and categories (Addison, 2026-12-18)

He was in the live app's Apparel Management looking for a way to make named packages
(not built yet), and named the piece library instead.

"Maybe we call the area we throw all the jersey pieces into the jersey item library. In
the library we can do what we already have. We put all the jersey items into it. I think
we can add more capabilities to it. Like categories. So we can search better. Categories
of a piece should be Hats, Jerseys/Shirts (Tops), Pants/Shorts (Bottoms), Accessories.
Accessories would be things like socks and belts and anything else for package."

In the mockup's lead organization view:

- The Item List tab is now **Jersey Item Library**. In the live app this is the tab
  called Jersey Package Library.
- Every item has one **category**: Hats, Jerseys/Shirts (Tops), Pants/Shorts (Bottoms) or
  Accessories. It is a required pick on Add Item and Edit, and it shows on the item's tile.
- The library has a **search box** and one **chip per category** with its count, All
  first, and a "Showing 4 of 10 items" line.
- The **package builder** lists the pieces under their category headings.
- An affiliate with full jersey autonomy picks a category for its own items the same way.
- **An organization can add its own categories** (his follow-up, same day): "Is there a way
  an org can make their own categories? Maybe these are pre set categories but maybe an org
  wants to make more due to having a lot more pieces." Manage Categories opens a list: the
  four presets, marked Preset, then the ones the organization added, each with Remove, and
  a box to add another. A name already in use is refused. Removing a category that has
  items asks first, inline, and those items then read "No category".

My assumptions, not his rulings:

- One category per item.
- Categories are for jersey items only. Extra gear has none.
- The four presets cannot be renamed or removed. A category an organization added can be
  removed but not renamed (remove it and add the new name).
- Categories belong to the lead organization. An affiliate picks from them and does not
  add its own.
- The pieces already in a live library have no category until someone picks one. They
  would show as "No category" and still work in a package.
- In the app, a category on a piece needs a new stored field, which is Ben's call.

## The order of the pieces in a package (Addison, 2026-12-18)

"I want to be able to rearrange the items in the package from top to bottom because that
is how they will show on the registration when a parent goes through it. So I want to
control that."

- The package builder has an **Order Families See** list under the pieces: every ticked
  piece, numbered top to bottom, with Move Up and Move Down on each row.
- A newly ticked piece goes to the bottom. The order is saved with the package and kept
  when it is edited.
- That order is the order of the pieces on the package card, on the family's size cards at
  registration, and on their confirmation.
- This replaces the old behaviour, where a package always followed the item list's order.

My assumption, not his ruling: buttons, not dragging, so it works the same on a phone, an
iPad and a keyboard. An affiliate that makes its own package orders it the same way.

