# FocusList: Tasks That Stick

![FocusList Screenshot]
![alt text](focus-list.png)

A calm, responsive todo list app built with vanilla HTML, CSS, and JavaScript. It helps users add, manage, and celebrate small wins with automatic local storage saving. Local-first design ensures privacy and offline access.

Live Demo: [https://your-username.github.io/focuslist-todo-app/](https://your-username.github.io/focuslist-todo-app/) <!-- Update with your GitHub Pages URL after Step 4 -->

## Features
- **Add Tasks**: Quickly add new tasks with a simple form.
- **Toggle Completion**: Mark tasks as done/undone with checkboxes.
- **Edit & Delete**: Inline editing and deletion for easy management.
- **Filters**: View all, active, or completed tasks.
- **Bulk Actions**: Complete all tasks or clear completed ones.
- **Task Counts**: Real-time stats on active, completed, and total tasks.
- **Toast Notifications**: Subtle feedback for actions like adding or removing tasks.
- **Local Storage**: Tasks persist across sessions using browser localStorage.
- **Keyboard-Friendly**: Supports Enter for adding/editing, Escape for canceling edits.
- **Responsive Design**: Works on mobile and desktop with clean, modern UI.
- **Accessibility**: ARIA labels and roles for screen reader support.
- **No Dependencies**: Pure vanilla JS—no frameworks or libraries needed.

## Tech Stack
- HTML5
- CSS3 (with custom variables, gradients, and animations)
- Vanilla JavaScript (ES6+ features like arrow functions and template literals)

## Installation & Local Setup
1. Clone the repo:
git clone https://github.com/dev-k99/FocusList

2. Navigate to the project folder:

3. Open `index.html` in your browser (no server needed).

## Usage
- **Adding a Task**: Type in the input field and click "Add task" (or press Enter).
- **Completing a Task**: Click the checkbox next to a task.
- **Editing a Task**: Click "Edit" on a task, make changes, and press Enter (or blur the field).
- **Deleting a Task**: Click "Delete" on a task.
- **Filtering**: Use the tabs (All, Active, Completed) to switch views.
- **Bulk Complete**: Click "Complete all" to toggle all tasks.
- **Clear Completed**: Click "Clear completed" to remove done tasks.
- Tasks save automatically—no manual save button required.

## Screenshots

- Home View: ![Home]!![alt text](home-view.png)
- Adding Task: ![Adding]![alt text](add-tasks.png)

## Development Notes
- **Storage Key**: Tasks are stored under `focuslist:tasks:v1` in localStorage.
- **ID Generation**: Uses `crypto.randomUUID()` for unique task IDs (fallback for older browsers).
- **Animations**: Subtle fade-in for new tasks; respects `prefers-reduced-motion`.
- **Customization**: Edit `style.css` variables (e.g., `--accent`) for theming.

## Contributing
Feel free to fork and submit pull requests! Issues welcome for bug reports or feature ideas.

## License
Free to use and modify.

Built by Kwanele as a simple portfolio project.