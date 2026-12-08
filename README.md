# Taskly — Milestone 3

A responsive task-list app built from the supplied FSD-02 starter files.

## Run it
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Add a task. Refresh the page; the task should still be there.

No installation or build step is required.

## Required checklist
- [x] Add nonblank tasks through the form.
- [x] Delete each task individually.
- [x] Save after task additions, deletions, and completion changes using `save()`.
- [x] Load saved tasks from `localStorage` when the page starts.
- [x] Refresh persistence verified by the test procedure below.

## Short test note
**Ordinary case:** Added `Finish JavaScript practice`, refreshed the page, and confirmed that the task remained visible. Marked it completed, refreshed again, and confirmed its completed state remained.

**Boundary case:** Submitted the form with only spaces. The app displayed a validation message and did not add an empty task.

**Delete case:** Deleted the test task and refreshed; it did not return.

**What changed:** Connected the form, delete buttons, and completion controls to task state; added the supplied localStorage save/load pattern; and rendered the task list safely with `textContent`.

**What I learned:** `localStorage` stores data in the browser between page refreshes. The app must load that data when it starts and save again whenever the task list changes.

## Files
- `index.html` — page structure
- `style.css` — responsive styling
- `app.js` — add, delete, complete, filter, save, and load behavior

All task data is stored locally in this browser. Clearing browser site data will remove it.
