Interactive To-Do List with LocalStorage

A dynamic task manager built with HTML, CSS, and vanilla JavaScript.

Features
Add tasks via the Add button or pressing Enter (empty/whitespace-only inputs are ignored).
Mark tasks as complete or active via checkbox or task text (completed tasks show a line-through style).
Delete individual tasks or Clear completed tasks at once.
Filter tasks by All, Active, or Done.
Live remaining-tasks counter.
Safe rendering with textContent to prevent HTML/script injection.
How Saving and Loading Data Works
All tasks are stored in a single tasks array of { id, text, done } objects.
Saving (save): Converts tasks into a JSON string with JSON.stringify(tasks) and writes it to localStorage under the key "tasks".
Loading (load): Reads localStorage.getItem("tasks") on startup and parses it with JSON.parse() inside a try/catch block, validating that the parsed value is an array of valid task objects so corrupted storage data never breaks the app.
Running Locally

Open index.html with VS Code Live Server or any static HTTP server.