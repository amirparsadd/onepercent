
const DATA_LOCALSTORAGE_KEY = "data"
const BASE_XP = 1000
const XP_PER_LEVEL = 5000

/**
 * @type {null | {update: number, xp: number, tasks: {title: string, xp: number}[]}}
 */
let data = null;

setDate()
loadData()
updateTasksDisplays()
updateXPDisplay()

document.querySelector("#createTaskForm").addEventListener("submit", (e) => {
  e.preventDefault()

  const title = document.querySelector("#title").value
  const xp = parseInt(document.querySelector("#xp").value)

  document.querySelector("#xp").value = ""
  document.querySelector("#title").value = ""

  addTask(title, xp)
})

function addXP(amount) {
  if(!data.xp) return

  data.xp += amount
  
  saveData()
  updateXPDisplay()
}

function addTask(title, xp) {
  if(!data.tasks) return

  data.tasks.push({
    title: title,
    xp: xp
  })

  saveData()
  updateTasksDisplays()
}

function deleteTask(idx) {
  if(!data.tasks) return

  data.tasks.splice(idx, 1)

  saveData()
  updateTasksDisplays()
}

function doneTask(idx) {
  if(!data.tasks) return

  addXP(data.tasks[idx].xp)
  data.tasks.splice(idx, 1)

  saveData()
  updateTasksDisplays()
}

function calculateLevel() {
  return Math.floor(data?.xp / XP_PER_LEVEL) + 1
}

function updateXPDisplay() {
  const percentComplete = Math.floor(((data?.xp - ((calculateLevel() - 1) * XP_PER_LEVEL)) / XP_PER_LEVEL) * 100)

  document.querySelector("#levelDisplayText").innerText = `Level ${calculateLevel()} - ${percentComplete}% Complete (${Math.floor(XP_PER_LEVEL - (data?.xp - ((calculateLevel() - 1) * XP_PER_LEVEL)))}XP Left)`
  document.querySelector("#xpToBeBetter").innerText = `${Math.ceil(data?.xp * 0.01)}XP To Be %1 Better`
  document.querySelector("#progressInnerCircle").style.height = `${percentComplete}%`
}

function updateTasksDisplays() {
  document.querySelector("#tasksAvailable").innerText = `${data?.tasks?.length} Tasks Available`

  const newTasksHTML = data?.tasks?.map((task, idx) => `
    <li>
      <p>
        ${task.title} - ${task.xp}XP
      </p>
      <div class="task-control">
        <button onclick="doneTask(${idx})">Done</button>
        <button onclick="deleteTask(${idx})" style="background-color: #b26565;">Delete</button>
      </div>
    </li>
    `).join("\n")
  
  document.querySelector("#tasksList").innerHTML = newTasksHTML
}

function loadData() {
  const fetchedData = localStorage.getItem(DATA_LOCALSTORAGE_KEY)

  if(!fetchedData) {
    data = {
      update: Date.now(),
      xp: BASE_XP,
      tasks: []
    }

    return
  }

  data = JSON.parse(fetchedData)
}

function saveData() {
  data.update = Date.now()

  if(!data) return
  localStorage.setItem(
    DATA_LOCALSTORAGE_KEY,
    JSON.stringify(data)
  )
}

function setDate() {
  document.querySelector("#dateText")
    .innerText = new Date().toDateString()
}

