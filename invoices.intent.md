# Screen: Invoice Management

From Addison, 2026-11-20: "We need an invoicing system built for the app. It's a
way for a person to receive a bill and be invoiced. There's basically two ways to
send invoices. One would be if a tryout or any sort of ticket needs to be added
in price, it would recognize that, and then it would maybe ask, hey, do you want
to send this invoice now? And it's yes. And then they get sent the invoice, and
then they can pay with a credit card online. The other way is to create invoices."

From Addison, 2026-11-20, later the same day: "Invoice management should be its
own menu item in general. We will probably need to work on what the host org sees
as it will need filters so it doesn't look crazy cluttered. Invoices can be sent
individually or in batches. Maybe you set an invoice that could be, let's say,
$500, and you have to send it to 20 different people. And then some invoices are
individual invoices."

`invoices.html` is four screens in one file. The bar at the top switches between
them; everything inside each screen is clickable with made-up families and prices.
A second row of chips shows the same page as the host organization and as one
affiliate's director.

## Where it lives

- Its own item in the left menu, **Invoice Management**, right under Registration
  Management (Addison's call, 2026-11-20). Not behind the Settings gear.
- Org admins see every affiliate's invoices. An affiliate director sees only their
  own affiliate's.
- Ways in from where a director already is (not drawn yet, for a later pass): the
  ticket change confirm (screen 3), a "Send invoice" on a family's row in a
  registration's Financials, and a registrant's Contact menu.

## Single invoices and batches

- A **single invoice** bills one family.
- A **batch** is the same invoice sent to several people at once: one amount, one
  due date, many families. Each person still gets their OWN invoice, with its own
  number, its own email, its own pay link and its own paid or unpaid status. The
  batch is only the label that holds them together.
- On the list a batch is ONE row however many people are in it ("Winter Classic
  tournament fee, batch of 20, 13 of 20 paid"). Opening it lists every family and
  who has paid, with Remind The Unpaid and Void The Unpaid for the whole batch.
  Any one family's invoice still opens and works like a single invoice.
- **Add People** on an open batch (Addison, 2026-11-20: "yes someone can be
  added, that would be a good feature"). It lists the affiliate's players who are
  not in the batch yet; the ones ticked get the same invoice as everyone else and
  are emailed straight away. Their due date defaults to the batch's, or to a week
  out when the batch's date has already passed.

## 1. Invoice Management (the list)

- Who uses it: an org admin, or an affiliate director for their own affiliate
- What they are doing: seeing what has been billed and what is still unpaid
- What they see: three tiles (Unpaid, Past due, Paid this month), a search and
  filters, and one row per single invoice or per batch
- Keeping it uncluttered, which matters most for the host organization:
  - The list opens on **Still open** (draft, sent, past due). Paid and void
    invoices are one filter change away, not in the way.
  - A batch is one row, not twenty.
  - The host organization gets a **By Affiliate** card first: one line per
    affiliate with Unpaid, Past due and Paid this month, and a Show button that
    narrows everything below (tiles and list) to that affiliate. A director does
    not see this card or the Affiliate filter.
  - Filters: search, Status, Kind (single invoices or batches), and Affiliate
    (host organization only).
  - Search looks inside batches, so a family's name finds their own invoice. If
    the match is already paid, the list says so and offers to show it.
- Opening a row shows the invoice as a document, its history (created, emailed,
  opened, paid) and what can be done to it: Resend, Copy Pay Link, Mark Paid
  Outside The App, Void. Each destructive one asks first, in place.
- Statuses: Draft, Sent, Past due (sent and past its due date), Paid (by card
  through the app), Paid outside the app (check or cash, marked by a director),
  Void

## 2. New Invoice (made by hand)

- Who uses it: the same admin or director
- What they are doing: billing one family for something that is not a
  registration: a tournament fee, a replacement jersey, winter workouts
- What they see: first a choice, One Person or Several People (A Batch).
  - One person: a player already in the system, or a name and email for someone
    who is not.
  - Several people: start from a team, a registration's completed players, every
    player in the affiliate, or pick by hand; then a checklist to tick or untick
    anyone, with a count. An optional batch name for the list.
  - Then the same for both: which affiliate is paid, one or more lines (what it
    is for and how much), a due date, an optional registration to show it on,
    and a note to the family. For a batch the total reads per person and for the
    whole group ("Each person $500.00, 20 people $10,000.00").
- What happens after: Review shows the invoice exactly as a family will get it.
  For a batch it says how many invoices go out and to whom, and the button reads
  "Send 20 Invoices". Save As Draft keeps it (or the whole batch) without sending.

## 3. From a ticket change (the app offers the invoice)

- Who uses it: a director changing a paid registrant to a ticket that costs more
- What they see: the ticket change confirm that already exists on the
  `addison/change-registrant-ticket` branch, plus one new choice: "Email the
  family an invoice for the difference now", on by default
- What happens after: the ticket changes. With the choice on, the invoice is
  created and emailed in the same step. Either way the difference shows as owed
  on that registration's Financials and the family's bar stops short. When the
  family pays the invoice, Financials goes to Paid by itself.

## 4. What the family gets

- Who uses it: a parent, on a phone
- What they see: an email from the affiliate with the amount, what it is for,
  the due date and one button; that button opens the invoice with a card form
  and a Pay button
- What happens after: they see "Paid", get a receipt by email, and the invoice
  shows as paid under Billing in their family portal

## Rules the mockup assumes

- An invoice is paid to ONE affiliate's bank account, picked on the invoice.
  It defaults to the player's affiliate. (The organization has no bank account
  of its own today.)
- An invoice is paid in full or not at all. No partial payments.
- A batch is paid to ONE affiliate and holds that affiliate's players. One family
  paying does nothing to the others in the batch. Confirmed by Addison,
  2026-11-20: no batch across several affiliates. "Typically an org will not send
  an invoice to parents as the host org account is technically only collecting
  affiliate fees. May need to change this later. I don't know yet." So invoices
  to families are an affiliate's business; the host organization's page is for
  seeing across affiliates.
- Everyone in a batch is billed the same amount (confirmed by Addison,
  2026-11-20). A different amount for one family is a single invoice.
- Money marked "paid outside the app" never passed through the app, so it is
  shown and not counted as card revenue.
- A paid invoice is refunded from Financials like any other card payment, not
  from the invoice.
- A voided invoice stays on the list for the record and can no longer be paid.

## Open questions for Addison

- Card fees: does the family pay a service fee on top of an invoice, the way
  they do at registration checkout? The mockup says "card fees follow the same
  rule as registration checkout" and shows no number.
- Reminders: should an unpaid invoice re-send itself (for example 3 days before
  it is due and the day after)?
- Who can be billed: only families already in the system, or anyone with an
  email (the mockup allows both)?
- Should a family be able to pay from their portal's Billing page as well as
  from the email link?
- Does a ticket change's invoice get its due date from a default (the mockup
  uses 7 days) or does the director pick it each time?

- Should a host organization admin be able to write an invoice at all, or only
  look? The mockup lets them, picking the affiliate that is paid, because today
  the same person often does both jobs. Addison expects this may change.
- The host organization billing an affiliate for its affiliate fees is a
  different thing from this page (it needs a bank account on the organization)
  and is not designed here.
- Host organization view: is By Affiliate the right first read, or would you
  rather it open already narrowed to "past due" across everyone?

## Out of scope

- Payment plans or installments on an invoice
- Recurring invoices
- A different amount per person inside one batch
- Text message delivery (the app cannot text yet)
- Taxes

## Notes for Ben

- Nothing here exists in the app yet. It needs its own records (an invoice, its
  lines, its events), a public pay page, a card charge on the affiliate's
  connected account, a ledger row for that charge, and the paid/failed webhooks.
  Whether the pay page is ours or the payment provider's hosted invoice is your
  call.
- Screen 3 plugs into what is already built on the ticket change branch: a
  dearer ticket leaves a balance that registration Financials shows as owed
  (`src/lib/registrations/ticket-change-balance.ts`, folded from audit events).
  A paid invoice should clear that same balance, and at that point it is real
  received money with a ledger row behind it.
- Decision issue: Londonberry/athengine#150.
- New components are commented at first use in the HTML: `invoice-lines`,
  `invoice-doc`, `invoice-timeline`, `email-preview`, `inline-confirm`,
  `button-row`, `pay-progress`, `family-column`, `card-placeholder`,
  `card-heading`, `people-picker`, and `status-stack` (commented where the
  script builds it). The `proto-guide`, `screen` and `[hidden]` rules are
  scaffolding for this file only.
- A batch needs no payment work of its own: it is a group id on ordinary
  invoices, plus the list rolling them up and the three bulk actions (send the
  drafts, remind the unpaid, void the unpaid).
- The list, the page header, the tiles and the stacked table use the app's own
  classes (`ui-page-header`, `reg-signups-stats`, `ui-data-table--stacked`), so
  they already look like production.
- Account levels (see `ACCOUNT-HIERARCHY.md`): invoices are affiliate-level
  money. An org admin sees every affiliate's invoices with the Affiliate filter;
  an affiliate director sees only their own.
