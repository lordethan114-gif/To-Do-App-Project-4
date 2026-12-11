// Project 4: To-Do List App
// Author: Ethan Roy

// DATA: an array of task objects
let tasks = [
    { text: "Finish Project 4", done: false },
    { text: "Study for Quiz", done: true },
    { text: "Email Boss", done: false }
];

// Which tab is selected: "all", "active", or "completed"
let currentFilter = "all";


// Function WITH a return value:
// returns how many tasks are not done yet
function countTasksLeft() {
    const notDone = tasks.filter(task => task.done === false);
    return notDone.length;
}


// Function WITH a return value:
// returns only the tasks that match the selected tab
function getFilteredTasks() {
    if (currentFilter === "active") {
        return tasks.filter(task => task.done === false);
    } else if (currentFilter === "completed") {
        return tasks.filter(task => task.done === true);
    } else {
        return tasks;
    }
}


// Function WITHOUT a return value:
// clears the list on the page and draws every task again
function showTasks() {
    const list = document.getElementById("task-list");
    list.textContent = "";  // remove the old list

    getFilteredTasks().forEach(function (task) {
        // Create the pieces of one task
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        const span = document.createElement("span");
        span.textContent = task.text;
        if (task.done) {
            span.classList.add("done");  // cross it out
        }

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        // Clicking the checkbox marks the task done / not done
        checkbox.addEventListener("click", function () {
            task.done = checkbox.checked;
            showTasks();
        });

        // Clicking Delete removes this task from the array
        deleteBtn.addEventListener("click", function () {
            const index = tasks.indexOf(task);
            tasks.splice(index, 1);
            showTasks();
        });

        // Put the pieces together and add them to the page
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });

    // Update the counter
    document.getElementById("counter").textContent = countTasksLeft() + " tasks left";
}


// Function WITHOUT a return value:
// adds the typed task to the array
function addTask() {
    const input = document.getElementById("task-input");

    if (input.value === "") {
        alert("Please type a task first!");
    } else {
        tasks.push({ text: input.value, done: false });
        input.value = "";  // empty the text box
        showTasks();
    }
}


// Function WITHOUT a return value:
// keeps only the tasks that are not done
function clearCompleted() {
    tasks = tasks.filter(task => task.done === false);
    showTasks();
}


// Function WITHOUT a return value:
// changes which tab is selected, then redraws the list
function setFilter(filterName) {
    currentFilter = filterName;
    showTasks();
}


// EVENT LISTENERS: connect the buttons to the functions
document.getElementById("add-btn").addEventListener("click", addTask);
document.getElementById("clear-btn").addEventListener("click", clearCompleted);
document.getElementById("all-btn").addEventListener("click", function () { setFilter("all"); });
document.getElementById("active-btn").addEventListener("click", function () { setFilter("active"); });
document.getElementById("completed-btn").addEventListener("click", function () { setFilter("completed"); });

// Show the starting tasks when the page loads
showTasks();
