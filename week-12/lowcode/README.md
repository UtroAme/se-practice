# Low-code build — Google Sheets (free personal Google account)

Spreadsheet "week-12 Smart Campus low-code (Room A-101, fictional)", two sheets:

- **Bookings** — the fixed data B1 10:00-11:00 and B2 14:00-15:00, with helper columns in minutes.
  `bookings.csv` is the sheet's own CSV output (Google Visualization `gviz/tq?tqx=out:csv`, read in
  my signed-in browser), so it is the builder's data, not retyped.
- **Check** — the four inputs (start, durationMinutes, roomBlocked as a no/yes dropdown, now) and
  the three outputs (isAvailable, reasonCode, message) as formulas. `check-sheet.tsv` is the layout
  with every formula as I entered it; `formulas-as-stored.txt` is the same formulas read back from
  the builder's formula bar (Russian locale names).

Not exported: the data-validation rule (dropdown no/yes on Check!B4) and the sharing setting have
no file export on the free plan; they are shown in `evidence/lowcode-*.png` and lab-report §5 and §8.
The sheet is private to its owner (sharing "Restricted"); no link to it is committed.
