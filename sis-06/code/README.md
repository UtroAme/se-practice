# ClubSeat — code-based version (SIS #06)

Reserve 1 to 4 seats for one club event with 20 seats. Plain HTML + JavaScript (ES modules),
no framework, no dependencies, nothing to install except Node.js for the test runner.

| File | Part |
| --- | --- |
| `validate.js` | input validation (`validateRequest`) |
| `logic.js` | core rules (`reserve`, `seatsLeft`, `CAPACITY`) |
| `ui.js` | user-facing output (`messageFor`, `handleRequest`, page rendering) |
| `index.html`, `style.css` | the page |
| `run-cases.mjs` | runs the test cases T1–T14 of `report.md` §5 against the real code |

## Run

ES modules do not load from `file://`, so serve the folder with any static server:

```text
cd sis-06/code
python -m http.server 8000
# open http://localhost:8000 in the browser
```

## Run the test cases

```text
cd sis-06/code
node run-cases.mjs            # all cases
node run-cases.mjs T8 T9      # only some cases
```

Data lives in memory only: reloading the page empties the event (out of scope, see report §2.1).
