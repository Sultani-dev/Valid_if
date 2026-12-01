// core.js - validation + core logic (no DOM access). v2 (after review fixes F1-F5).
(function (root) {
  const PRIORITIES = ["Low", "Medium", "High"];
  const MAX_TASKS = 20;

  const MAX_DATE = "2036-12-31"; // FIX F4: upper bound
  function isRealDate(str) {
    if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
    const [y, m, d] = str.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }

  // ---- 1) Input validation ----
  function validateInput(input, tasks, today) {
    const errors = [];
    // FIX F5: reject null/undefined/non-object input instead of throwing TypeError
    if (input === null || typeof input !== "object") { return { title: "", errors: ["Input must be an object."] }; }
    // FIX F2: reject non-string input instead of throwing TypeError
    if (typeof input.title !== "string") { return { title: "", errors: ["Title must be text."] }; }
    const title = input.title.trim();
    if (!title) errors.push("Title is required.");
    else if (title.length < 3 || title.length > 60) errors.push("Title must be 3-60 characters.");

    if (!PRIORITIES.includes(input.priority)) errors.push("Priority must be Low, Medium or High.");

    // FIX F1: strict YYYY-MM-DD parse that rejects impossible dates (e.g. 2027-02-30)
    if (!isRealDate(input.dueDate)) errors.push("Due date must be a real date in YYYY-MM-DD format.");
    else if (input.dueDate < today) errors.push("Due date cannot be in the past.");
    else if (input.dueDate > MAX_DATE) errors.push("Due date must be on or before " + MAX_DATE + ".");

    if (tasks.length >= MAX_TASKS) errors.push("Task limit (20) reached.");
    if (tasks.some(t => t.title.toLowerCase() === title.toLowerCase() && t.dueDate === input.dueDate))
      errors.push("Duplicate task for the same due date.");
    return { title, errors };
  }

  // ---- 2) Core logic ----
  let nextId = 1;
  function addTask(input, tasks, today) {
    const { title, errors } = validateInput(input, tasks, today);
    if (errors.length) return { ok: false, errors };
    const task = { id: nextId++, title, priority: input.priority, dueDate: input.dueDate };
    return { ok: true, task, tasks: tasks.concat(task) };
  }

  const api = { addTask, validateInput, PRIORITIES, MAX_TASKS };
  if (typeof module !== "undefined") module.exports = api; else root.TaskCore = api;
})(this);
