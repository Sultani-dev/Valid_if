# Low-code version (Task #03) - build guide for Google AppSheet (free tier)

STATUS: NOT BUILT YET. This file is a build recipe. The expressions below were
written but NOT tested by the AI assistant - test every one in AppSheet and
record the real result in the report (Section 6). Do not copy results that you did
not see yourself.

Why AppSheet: its column constraint is literally called "Valid_If", which matches
the Valid_if repo name, and the free plan is enough (no subscription needed).

## 1. Data (Google Sheet named "Tasks")
Columns (row 1): ID | Title | Priority | DueDate
- Put 2-3 fictional rows only (e.g. "Buy books", "Study").

## 2. Create the app
Google Sheets > Extensions > AppSheet > Create an app. Table = Tasks.

## 3. Column settings (Data > Tables > Tasks > Columns)
| Column   | Type  | Key | Settings |
|----------|-------|-----|----------|
| ID       | Text  | yes | Initial value: UNIQUEID()  (hide from form) |
| Title    | Text  |     | Require = ON |
| Priority | Enum  |     | Values: Low, Medium, High. Initial value: "Medium". Require = ON |
| DueDate  | Date  |     | Require = ON |

## 4. Valid_If expressions (column > Data validity > Valid_If) + Invalid value error
Title (length 3-60 after trim):
    AND(LEN(TRIM([_THIS])) >= 3, LEN(TRIM([_THIS])) <= 60)
  Error text: Title must be 3-60 characters.

DueDate (not past, not after 2036-12-31):
    AND([_THIS] >= TODAY(), [_THIS] <= DATE("2036-12-31"))
  Error text: Due date must be today or later, and on or before 2036-12-31.

Duplicate (same title, case-insensitive, same due date) - put on Title as a 2nd condition:
    ISBLANK(FILTER("Tasks", AND(LOWER([Title]) = LOWER(TRIM([_THISROW].[Title])), [DueDate] = [_THISROW].[DueDate], [ID] <> [_THISROW].[ID])))
  Error text: Duplicate task for the same due date.
  (If AppSheet rejects this syntax, use SELECT(Tasks[ID], ..., TRUE) with COUNT(...) = 0
   and record the workaround under "platform restrictions".)

Task limit (20): on Title add
    COUNT(Tasks[ID]) < 20
  Error text: Task limit (20) reached.

## 5. Things to record as platform restrictions / workarounds
- Date picker normally prevents impossible dates (2027-02-30) so test T7/T11/T12 can
  only be tried through the picker - say so, do not count as a failure or a pass of
  "text parsing".
- Non-text title / null input (T13, T15, T16) cannot be sent through the AppSheet form.
  Mark "N/A - blocked by column type", not "Pass".
- Any behaviour you could not make work -> write "Not implemented" (never "Pass").

## 6. Evidence to collect
Screenshots: Data table + column settings, the form, an error message, a successful add.
Timers: stopwatch for setup / implementation / debugging / testing (separately).
