// core.js - validation + core logic (no DOM access). v1 baseline.
(function (root) {
  const PRIORITIES = ["Low", "Medium", "High"];
  const MAX_TASKS = 20;

  // ---- 1) Input validation ----
  function validateInput(input, tasks, today) {
    const errors = [];
    const title = (input.title || "").trim();
    if (!title) errors.push("Title is required.");
    else if (title.length < 3 || title.length > 60) errors.push("Title must be 3-60 characters.");

    if (!PRIORITIES.includes(input.priority)) errors.push("Priority must be Low, Medium or High.");

    const d = new Date(input.dueDate);
    if (!input.dueDate || isNaN(d.getTime())) errors.push("Due date is invalid.");
    else if (input.dueDate < today) errors.push("Due date cannot be in the past.");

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
