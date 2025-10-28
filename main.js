"use strict";

// GLOBAL VARIABLES

// Array to hold all user's task items (each with title, description, and time)
let toDoList = []; // Mutable array to allow dynamic updates

// Access input fields from the DOM
const tittleTextBox = document.getElementById("tittleTextBox");
const taskTextBox = document.getElementById("taskTextBox");
const timeTextBox = document.getElementById("timeTextBox");

// Access container to display tasks
const containerDiv = document.getElementById("containerDiv");

// INITIALIZATION

// Loads existing data from localStorage and displays it
function loadData() {
    loadToDo(); // Load tasks from LocalStorage
    displayToDoList(); // Display tasks on the page
}

// FORM ACTIONS

// Handles adding a new task to the list. Triggered when the user submits the form.
function addToDo() {
    const isValid = validateToDoList(); // Validate user input
    if (!isValid) return; // Stop if validation fails
    pushToDo(); // Add task to the array
    displayToDoList(); // Update the task display
    clearForm(); // Reset input fields
    saveToDo(); // Save tasks to LocalStorage
}

// Creates a new task object from the input values and adds it to the array
function pushToDo() {
    const tittle = tittleTextBox.value;
    const task = taskTextBox.value;
    const time = timeTextBox.value;
    const toDo = { tittle, task, time };
    toDoList.push(toDo);
}

// Clears all form input fields and sets focus back to the title input box
function clearForm() {
    tittleTextBox.value = "";
    taskTextBox.value = "";
    timeTextBox.value = "";
    tittleTextBox.focus();
}

// DISPLAY 

// Displays all tasks in the container by looping through the toDoList array
function displayToDoList() {
    let content = "";
    for (const [index, toDo] of toDoList.entries()) {
        const card = `
        <div class="card">
            <span onclick="deleteMe(${index})">✖️</span>
            <div class="taskTitle">${toDo.tittle}</div>
            <div class="taskTextCard">${toDo.task}</div>
            <div id="dateText">${toDo.time.replace("T", " ")}</div>
        </div>
        `;
        content += card;
    }
    containerDiv.innerHTML = content;
}

// STORAGE MANAGEMENT

// Saves the toDoList to LocalStorage
function saveToDo() {
    const json = JSON.stringify(toDoList);
    localStorage.setItem("ToDo", json);
}

// Loads tasks from LocalStorage and parses it back into JavaScript objects
function loadToDo() {
    const json = localStorage.getItem("ToDo");
    if (json) {
        toDoList = JSON.parse(json);
    }
}

// DELETE OPTION 

// Deletes a task from the toDoList and updates the display and storage
function deleteMe(index) {
    toDoList.splice(index, 1);
    displayToDoList();
    saveToDo();
}

// VALIDATION 

// Validates the user input for task title, description, and date/time
function validateToDoList() {
    const tittle = tittleTextBox.value;
    const task = taskTextBox.value;
    const time = timeTextBox.value;
    const inputDate = new Date(time);
    const now = new Date();

    // Allows the user to add a task for the current minute or any future time
    // The seconds and milliseconds are ignored to ensure the task can be added at the start of the current minute.
    now.setSeconds(0, 0);
    inputDate.setSeconds(0, 0);

    if (!tittle) {
        alert("Please enter a task title!");
        return false;
    }
    if (!task) {
        alert("Please enter a task description!");
        return false;
    }
    if (!time) {
        alert("Please choose a date and time!");
        return false;
    }
    if (inputDate < now) {
        alert("Please choose a current or a future time!");
        return false;
    }
    return true;
}
