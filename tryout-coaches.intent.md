# Screen: Tryout Coaches (a tryout's Coaches tab)

From Addison, 2026-12-12: "I think quite possibly on the admin side for orgs, we may
need a tab or ability to add coaches to tryout management ... we would need a mass
import capability as well as selecting coaches quite possibly across multiple
affiliates. I could see a process being there would be a button for this or checkbox
of do you want to select coaches from other affiliates within the org? Then a bigger
filter would put up if yes with coaches being able to be selected with their
information as well as their affiliate they are tied to."

Later the same day: "Another capability for a tryout and coaches would be to be able
to select what they do for a tryout. We could have layers. Check in. When selected
they can only do the checkin. Evaluators, they can evaluate players when we continue
to build that. Tryout directors, they can do everything and send out comms to coaches
and parents/players. The org or affiliate admin setting up the tryout should be able
to select capabilities of a coach listed in the event and their above job."

And: "for coaches they don't start as anything. Let org or affiliate directors pick
everything for a coach. The list of coaches should be as easy as a table where we can
scroll through quickly to choose their roles in a tryout by checking boxes. No saving
necessary. Just check and go to next. We need to add a piece as well. Data Input as
an option. They will input data in a tryout when we build that out. That is different
than evaluating."

Then, on the two open questions: "lets do a send email button. Maybe they can have a
note next to name or something that labels if they got an email or not. Like not
notified in red and when email is sent it says in green notified." And: "yes start
every coach as a check in at least. Just so they can view players in registration and
their data. All data but financials of course."

- Who uses it: an organizational director or an affiliate director setting up a
  tryout, on a computer or an iPad, sometimes a phone at the field
- What they are doing: deciding which coaches work this tryout and what each one
  may do there
- What they see: one row per coach (name, email, phone, affiliate) and one tick box
  per job: Check-in, Data Input, Evaluator, Tryout Director
- What happens after: a coach with at least one box ticked finds the tryout under
  their own Tryout Management, sees its players and their registration details, and
  can do only their jobs; a coach with none cannot see the tryout

## Where it lives

- A new **Coaches** tab on a tryout in Registration Management, after Coupon Codes.
  Tryouts only, like Check-in.
- The coach's side is the existing Tryout Management item (was Tryout Evals).

## The rules, as Addison set them

- **Every coach at the tryout's affiliate starts with Check-in.** A director gives
  out every other job, and can untick Check-in to take a coach off the tryout. A
  coach from another affiliate starts with nothing. (Addison first said coaches
  start as nothing, then settled on Check-in as the floor so nobody loses their
  tryouts.)
- **Every job sees the players and their registration details**: the participants
  list, registration answers and contact cards. **No job sees money.**
- **Directors of the tryout's own affiliate are always in**, with every job, and
  cannot be turned off. Addison: "if I am already part of an affiliate, I should be
  listed and able to view no matter what." Organizational directors are always in
  too; they are not rows here because they reach every tryout already.
- **Directors can be given jobs like coaches.** A director from another affiliate is
  in the list (with a Director tag) and gets jobs by tick.
- **Every tick saves at once.** No Save button. The row says Saved.
- **The jobs:**
  - Check-in: checks players in on the day.
  - Data Input: enters testing numbers for players at the tryout. Not the same as
    evaluating. The screen it opens is not built yet.
  - Evaluator: rates players.
  - Tryout Director: all of the above, plus Comms to the tryout's coaches and to
    families. Ticking it ticks and locks the other three. No money: Financials,
    refunds and coupon codes stay with real directors.
- **Other affiliates:** an organizational director ticks "Also show coaches from
  other affiliates"; the list grows, with chips to narrow by affiliate. An affiliate
  director does not get that box. A coach from another affiliate who already holds a
  job here stays on the list for everyone.
- **Import A List:** paste emails, tick the jobs to give, Review (found, or not added
  and why), Add. It never makes a new coach login. An email with no coach is sent to
  Coach Management.
- **Email:** its own **Send Email** button, Addison's call. A coach with a job and
  no email about it yet wears a red **Not notified** label beside their name. Send
  Email gives each of them one email with their jobs and a link, and the label turns
  to a green **Notified**. A tick after that turns the coach red again. A Not
  Notified chip narrows the list to the ones still waiting.

## For Ben

- This needs somewhere to keep "this person, this tryout, these jobs". There is no
  such record today. That is a schema change, so it is Ben's.
- It changes who can open a tryout: from "every coach linked to the affiliate" to
  "only people with a job ticked, plus the affiliate's directors". Nobody loses a
  tryout on release, because every coach linked to the affiliate starts with
  Check-in. But today those coaches can also rate players; under this they cannot
  until a director ticks Evaluator.
- Check-in as the floor means every coach at the affiliate sees each tryout's
  players, registration answers and family contacts. That is close to today's reach
  (the participants list and contact cards), plus registration answers.
- Check-in for a coach is a new door: the Check-in page lives in Registration
  Management, which coaches cannot open.
- Tryout Director gives a coach Comms on one tryout. Comms is director-only today.
- Out of scope here: the Data Input screen itself, and what Evaluator grows into.

## New components in the mockup

`job-table`, `job-check`, `saved-flag` (the table of tick boxes that saves on a
tick), `job-legend`, `notice-strip`, `import-panel`, `filter-stack`, `card-heading`,
`muted-line`, `button-row`. `proto-guide` is the prototype's own bar, not a product
piece.
