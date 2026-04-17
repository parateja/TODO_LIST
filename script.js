// =============================
// STATE VARIABLES
// =============================

let tasks = []

let filter = "all"

let history = []

let redoStack = []


// =============================
// ELEMENTS
// =============================

const input = document.getElementById("taskInput")

const list = document.getElementById("taskList")

const totalCount = document.getElementById("totalCount")

const completedCount = document.getElementById("completedCount")

const pendingCount = document.getElementById("pendingCount")

const themeBtn = document.getElementById("themeToggle")

const themeIcon = document.getElementById("themeIcon")


// =============================
// SAVE HISTORY (UNDO SUPPORT)
// =============================

function saveHistory(){

history.push(JSON.stringify(tasks))

redoStack = []

}


// =============================
// ADD TASK
// =============================

function addTask(){

let text = input.value.trim()

if(text === "") return


saveHistory()


tasks.push({

id: Date.now(),

text: text,

completed: false,

time: new Date().toLocaleString()

})


input.value = ""

render()

}


// ENTER KEY SUPPORT
input.addEventListener("keypress", e=>{

if(e.key === "Enter") addTask()

})


// ADD BUTTON
document.getElementById("addBtn").onclick = addTask



// =============================
// DELETE TASK
// =============================

function deleteTask(id){

saveHistory()

tasks = tasks.filter(task => task.id !== id)

render()

}



// =============================
// TOGGLE COMPLETE
// =============================

function toggleTask(id){

saveHistory()

tasks = tasks.map(task =>

task.id === id

? {...task, completed: !task.completed}

: task

)

render()

}



// =============================
// EDIT TASK
// =============================

function editTask(id){

let newText = prompt("Edit task")

if(!newText) return


saveHistory()

tasks = tasks.map(task =>

task.id === id

? {...task, text: newText}

: task

)

render()

}



// =============================
// CLEAR ALL TASKS
// =============================

function clearAll(){

if(tasks.length === 0) return


saveHistory()

tasks = []

render()

}



// =============================
// FILTER TASKS
// =============================

function setFilter(type){

filter = type

render()

}



// =============================
// UNDO FUNCTION
// =============================

function undo(){

if(history.length === 0) return


redoStack.push(JSON.stringify(tasks))

tasks = JSON.parse(history.pop())

render()

}



// =============================
// REDO FUNCTION
// =============================

function redo(){

if(redoStack.length === 0) return


history.push(JSON.stringify(tasks))

tasks = JSON.parse(redoStack.pop())

render()

}



// =============================
// THEME TOGGLE (ICON CHANGE)
// =============================

themeBtn.onclick = () => {

document.body.classList.toggle("dark")

if(document.body.classList.contains("dark")){

themeIcon.textContent = "☀️"   // sun icon

}else{

themeIcon.textContent = "🌙"   // moon icon

}

}



// =============================
// RENDER UI
// =============================

function render(){


// FILTER LOGIC

let filteredTasks = tasks.filter(task => {

if(filter === "completed") return task.completed

if(filter === "pending") return !task.completed

return true

})


// CLEAR UI

list.innerHTML = ""


// CREATE TASK ELEMENT

filteredTasks.forEach(task => {


let li = document.createElement("li")

li.className = task.completed ? "completed" : ""


li.innerHTML = `

<div class="task-left">

<input
type="checkbox"
${task.completed ? "checked" : ""}
onclick="toggleTask(${task.id})"
>

<div>

<span>${task.text}</span>

<div class="time">
${task.time}
</div>

</div>

</div>


<div>

<button onclick="editTask(${task.id})">
✏️
</button>


<button onclick="deleteTask(${task.id})">
❌
</button>

</div>

`


list.appendChild(li)

})



// UPDATE COUNTS

totalCount.textContent = tasks.length


completedCount.textContent =
tasks.filter(t => t.completed).length


pendingCount.textContent =
tasks.filter(t => !t.completed).length


}



// INITIAL RENDER

render()