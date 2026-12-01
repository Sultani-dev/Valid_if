const { addTask } = require("./core.js");
const TODAY = "2026-11-30";
const ok = (r) => r.ok === true;
const mk = (title, priority = "Medium", dueDate = "2026-12-05") => ({ title, priority, dueDate });
const full = Array.from({ length: 20 }, (_, i) => ({ id: i, title: "Task " + i, priority: "Low", dueDate: "2026-12-31" }));
const cases = [
  ["T1 Normal valid task", () => addTask(mk("Buy books"), [], TODAY), r => ok(r)],
  ["T2 Boundary: title 3 chars", () => addTask(mk("abc"), [], TODAY), r => ok(r)],
  ["T3 Boundary: title 61 chars", () => addTask(mk("a".repeat(61)), [], TODAY), r => !ok(r)],
  ["T4 Boundary: due date = today", () => addTask(mk("Today task", "High", TODAY), [], TODAY), r => ok(r)],
  ["T5 Invalid: empty/space title", () => addTask(mk("   "), [], TODAY), r => !ok(r)],
  ["T6 Invalid: past due date", () => addTask(mk("Old task", "Low", "2026-11-29"), [], TODAY), r => !ok(r)],
  ["T7 Invalid: impossible date 2026-02-30", () => addTask(mk("Fake date", "Low", "2026-02-30"), [], TODAY), r => !ok(r)],
  ["T8 Repeated op: duplicate rejected", () => { const a = addTask(mk("Study"), [], TODAY); return addTask(mk("study"), a.tasks, TODAY); }, r => !ok(r)],
  ["T9 Invalid: unknown priority", () => addTask(mk("Prio test", "Urgent"), [], TODAY), r => !ok(r)],
  ["T10 Boundary: 21st task rejected", () => addTask(mk("Extra task"), full, TODAY), r => !ok(r)],
  ["T11 Invalid: real-looking impossible date 2027-02-30", () => addTask(mk("Fake date", "Low", "2027-02-30"), [], TODAY), r => !ok(r)],
  ["T12 Invalid: wrong date format 12/5/2027", () => addTask(mk("Slash fmt", "Low", "12/5/2027"), [], TODAY), r => !ok(r) && /YYYY-MM-DD/.test(r.errors.join())],
  ["T13 Invalid: non-text title (number)", () => addTask(mk(12345), [], TODAY), r => !ok(r)],
  ["T14 Boundary: far-future date 9999-12-31", () => addTask(mk("Far away", "Low", "9999-12-31"), [], TODAY), r => !ok(r)],
  ["T15 Invalid: null input (no crash)", () => addTask(null, [], TODAY), r => !ok(r)],
  ["T16 Invalid: due date given as number 20270101", () => addTask(mk("Number date", "Low", 20270101), [], TODAY), r => !ok(r)],
];
let pass = 0;
for (const [name, run, expect] of cases) {
  let res, good; try { res = run(); good = expect(res); } catch (e) { res = { error: e.message }; good = false; }
  if (good) pass++;
  console.log((good ? "PASS " : "FAIL ") + name + "  -> " + JSON.stringify(res.errors || (res.task ? "ok" : res)));
}
console.log(`\n${pass}/${cases.length} passed`);
