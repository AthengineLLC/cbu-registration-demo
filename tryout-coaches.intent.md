# Screen: Tryout Staff (a tryout's Tryout Staff tab)

The file is still named `tryout-coaches.html` so the link Ben already has keeps
working. It began as a Coaches tab and became Tryout Staff the same day.

## Addison's words, 2026-12-12, in order

"I think quite possibly on the admin side for orgs, we may need a tab or ability to
add coaches to tryout management ... we would need a mass import capability as well
as selecting coaches quite possibly across multiple affiliates."

"The list of coaches should be as easy as a table where we can scroll through quickly
to choose their roles in a tryout by checking boxes. No saving necessary. Just check
and go to next. We need to add a piece as well. Data Input as an option. They will
input data in a tryout when we build that out. That is different than evaluating."

"lets do a send email button ... not notified in red and when email is sent it says
in green notified." And: "yes start every coach as a check in at least."

Then the change that made it Tryout Staff: "There are many roles at a tryout. Some
people won't be coaches. But admins running certain things, volunteers. Etc. So some
are technically not coaches."

"All non coaches should not see any contact info. They can see tryout info like names
and jersey numbers. But no contact unless we approve it. Maybe a parent admin will
need to view contact info in case they see some issue that needs to be fixed at check
in. But I would assume if they are in a non coach role maybe we can select a box if
they can view contacts. When we invite someone to a tryout we have to select what we
are inviting as. A coach. Tryout staff (like a parent or volunteer). Director of
tryout. Metric recorders can be tryout staff or coaches fyi. But I would say above is
the correct 3 pieces. We could even add more jobs for tryout staff. But those three
are the core."

- Who uses it: an organizational director or an affiliate director setting up a
  tryout, on a computer or an iPad, sometimes a phone at the field
- What they are doing: deciding who works this tryout, what each person is invited
  as, what jobs they do, and whether a non coach may see family contacts
- What they see: one row per person (name, email, phone, affiliate), an Invited As
  pick, and tick boxes for Check-in, Data Input, Evaluator and View Contacts
- What happens after: an invited person finds the tryout in their own menu and can do
  only their jobs; someone not invited cannot see the tryout

## Where it lives

- A new **Tryout Staff** tab on a tryout in Registration Management, after Coupon
  Codes. Tryouts only, like Check-in.
- The coach's side is the existing Tryout Management item.

## The rules

- **Invited as, one of three** (his three pieces):
  - **Coach**: sees the players and their family contacts, does the jobs ticked.
  - **Tryout Staff**: a parent or volunteer. Sees player names and jersey numbers
    only. No family contacts unless a director ticks **View Contacts** for them.
  - **Director Of Tryout**: does every job, sees contacts, sends Comms to staff and
    families. No money.
- **The jobs:** Check-in; Data Input (his "metric recorders", a coach or tryout
  staff); Evaluator. More jobs for tryout staff can be added later.
- **Every coach at the tryout's own affiliate starts invited as a Coach with
  Check-in.** Everyone else starts not invited.
- **Directors of the tryout's own affiliate are always in** as Director Of Tryout and
  cannot be turned off.
- **Nobody on this tab sees money.**
- **Every change saves at once.** No Save button. The row says Saved.
- **Invite Someone:** for a parent or volunteer who is not on the list. Name, email,
  invited as, jobs. An email that already has a family login uses that login. An
  email with no login gets an invite that opens only this tryout.
- **Other affiliates:** an organizational director ticks "Also show coaches from
  other affiliates". An affiliate director does not get that box, but can invite any
  parent or volunteer.
- **Import A List:** paste emails, pick what they are invited as, tick jobs, Review,
  Add. As Coach it never makes a coach login (it points to Coach Management). As
  Tryout Staff an unknown email becomes a new invite.
- **Email:** its own **Send Email** button. Red **Not notified** beside a name until
  the email goes, green **Notified** after. Any change turns the person red again.

## Calls made in the mockup that Addison has not ruled on

- **Evaluator is coaches only.** Tryout staff cannot be ticked as Evaluator.
- **Only a coach or director of the club can be invited as a Coach.** A parent or
  volunteer is Tryout Staff or Director Of Tryout.
- **Ticking a box on someone not invited invites them**: a club coach as Coach,
  anyone else as Tryout Staff.
- **When tryout staff access ends** is not in the mockup. Suggested: it switches off
  on its own a set time after the tryout.

## For Ben

- This needs somewhere to keep "this person, this tryout, invited as, these jobs,
  may view contacts, was emailed". There is no such record today. Schema, so Ben's.
- **A new kind of person.** Tryout staff may be a parent using their family login, or
  someone with no login at all who needs one that opens only one tryout. The app has
  director, coach, parent and player logins today.
- **A second view of the same tryout.** Tryout staff see names and jersey numbers,
  with contacts, registration answers and money all withheld unless View Contacts is
  ticked. That has to be enforced where the data is read, not only hidden on screen.
- It changes who can open a tryout: from "every coach linked to the affiliate" to
  "only invited people, plus the affiliate's directors". Nobody loses a tryout on
  release, because the affiliate's coaches start invited with Check-in. But today
  those coaches can also rate players; under this they cannot until a director ticks
  Evaluator.
- Check-in for a coach or tryout staff is a new door: the Check-in page lives in
  Registration Management, which they cannot open.
- Director Of Tryout gives a non director Comms on one tryout.
- Out of scope here: the Data Input screen itself, and what Evaluator grows into.

## New components in the mockup

`job-table`, `job-check`, `role-pick`, `saved-flag` (the table of picks and tick boxes
that saves on a change), `job-legend`, `notice-strip`, `import-panel` (used for Invite
Someone and Import A List), `filter-stack`, `card-heading`, `muted-line`,
`button-row`. `proto-guide` is the prototype's own bar, not a product piece.
