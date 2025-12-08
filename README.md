# ToDo List

A simple and responsive ToDo List application built with **HTML, CSS, and vanilla JavaScript**.

Users can create tasks with a title, detailed description, and a specific date & time. All tasks are saved in the browser using `localStorage`, so they remain available even after refreshing the page.

---

## 🔗 Live Demo

👉 [Open the ToDo List app](https://tom-liron.github.io/ToDo-List/)

---

## ✨ Features

- Add a task with:
  - **Title**
  - **Description**
  - **Date & time**
- Tasks are displayed as **cards** in a responsive grid layout.
- Each card shows:
  - Task title
  - Task description
  - Date & time
- Delete a task with a single click (✖️ icon).
- Basic validation:
  - Title is required
  - Description is required
  - Date & time are required
  - Past dates are not allowed – only current or future date/time
- Tasks are saved in **localStorage**, so they persist between page reloads.
- Simple, friendly UI with background image and hover effects.

---

## 🛠 Tech Stack

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **localStorage** for client-side persistence

---

## 📁 Project Structure

```text
ToDo-List/
├── index.html        # Main HTML page
├── style.css         # Styles for layout and design
├── main.js           # App logic (tasks, validation, localStorage, DOM rendering)
├── assets/
│   └── images/
│       └── office_table.jpg   # Background image
└── .vscode/
    └── settings.json          # VS Code settings (auto-generated)
