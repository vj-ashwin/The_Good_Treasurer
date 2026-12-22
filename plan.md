# UI improvement plan

Branch: `ui-improvement` · Status: **implemented, ready for review**

Goal: make the trip screen quicker to read and use on phones and PCs, without
changing how money is calculated or stored.

## What is wrong today

Checked on `fadab85` in Edge at 390×844 and 1440×900, using the QA Example Trip.
The supplied screenshots show an older build; items marked † appear in both.

| # | Problem | Evidence | Where |
| --- | --- | --- | --- |
| 1 | Expenses are pushed off the first screen † | First expense starts at 792px of 844px on a phone, 496px of 900px on a PC | Phone, PC |
| 2 | Four stacked filters are always open † | They fill about 325px on a phone | Phone |
| 3 | Dialog sits in the top-left corner † | 0px gap on the left, 32px on the right | Phone, PC |
| 4 | Names collapse to one letter per line | "Alice" beside the Organiser badge, Edit and Remove | Phone |
| 5 | No theme toggle in the sidebar | It exists only in the mobile top bar | PC |
| 6 | Rename pencil is invisible on touch | It appears only on hover or keyboard focus | Phone |
| 7 | Expense rows are tall and mostly empty † | Edit and Delete take their own line in every row | Phone, PC |
| 8 | The trip total is hidden in the Report tab † | No total on the opening screen | Phone, PC |
| 9 | Amount is the sixth field in the form † | It starts 584px down the dialog | Phone |
| 10 | Participant checkboxes are small | Label is 20px high; the target is 44px | Phone |
| 11 | Text describes storage, not the task † | "in paise", "integer paise", "participant(s)", "live expenses" | Phone, PC |

## Changes

### 1. Trip header and tabs
- Put the trip name, date and people count in a compact header.
- Add a summary: **Total spent**, **Per person**, **Expenses**. Values come from
  the existing report calculation; no new money arithmetic.
- Show all four tabs in one row on phones, with the icon above the label.
- Always show the rename pencil.

### 2. Expense list
- Remove the "Expenses" introduction card. On a PC, Add expense moves beside
  search; phones keep the floating button.
- Phone: show search and a **Filters** button with an active count. Sort,
  Category and Paid by open below it.
- PC: show search, filters and Add expense in one toolbar.
- Give each expense a category icon, title, payer and amount. Selecting the
  expense opens Edit; Delete becomes a labelled icon button, 44px on phones.
- Group rows under date headings when sorted by date.

### 3. Add and edit expense
- Phone: full-width sheet attached to the bottom. PC: centred dialog.
- Order: Amount, Title, Paid by, Split, Participants, Date, Category.
- Itemized mode keeps its line items in place of the single amount.
- Put GST and service charge under **Taxes and charges**, opened automatically
  when an expense already has them.
- Use 44px selectable name chips for participants, still real checkboxes.
- Keep the total and any validation message above Save. Put Cancel and Save
  side by side.
- Apply the same sheet and centring to New trip.

### 4. People, Report and History
- People: name and badge on the first line; actions no longer squeeze the name.
- Report: put **Who pays whom** directly after the summary. Group the export
  buttons and shorten their labels. Report contents and exports stay light.
- History: match the new row spacing and type sizes.

### 5. App frame and visual style
- PC: add the theme toggle to the sidebar and widen content from 768px to about
  960px.
- Use one set of spacing, corner and text sizes. Use blue for primary actions
  and selection only.
- Replace storage wording with plain text, such as "4 people".
- Respect the reduced-motion setting for the drawer and sheet.

## Files

- `src/index.css`
- `src/components/`: `AppShell`, `ExpensesPanel`, `PeoplePanel`, `ReportPanel`,
  `HistoryPanel`, `CreateTripDialog`, `icons`
- `src/pages/`: `TripDetailPage`, `TripListPage`
- New: `src/components/TripSummary.tsx`

Not touched: `src/lib/**`, data hooks, `firestore.rules`, tests, `.env*`.
No new dependencies.

## Order of work

1. Fix the defects: 3, 4, 5, 6 and 10.
2. Header, summary and tabs.
3. Expense list and filters.
4. Expense and New trip dialogs.
5. People, Report, History and wording.

Each step is a separate commit, so any one can be reverted.

## Done when

- [x] At 390×844, at least two full expenses show before scrolling.
- [x] At 1440×900, at least five full expenses show before scrolling.
- [x] No sideways scrolling at 320, 390, 768 or 1440px.
- [x] Phone controls are at least 44px high.
- [x] Dialogs are centred on PC and full width on phones.
- [x] A 50-character name stays readable at 320px.
- [x] The trip, home and dialog screens are checked in Edge, in light and dark.
- [ ] The sign-in screen and the export downloads are checked by hand.
- [x] Add, edit, delete, restore, filter and rename are checked on the QA trip.
- [x] `npm run lint`, `npm test` and `npm run build` pass.

## Outside this branch

- **"Powered by Netlify" badge:** it covers content in the screenshots, but it
  is not in this repository. It has to be turned off in Netlify.
- **Known calculation and export findings:** the earlier audit items, including
  category totals, stay separate from this visual work.
