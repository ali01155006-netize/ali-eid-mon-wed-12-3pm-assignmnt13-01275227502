
// type
type Priority = "low" | "medium" | "high"
enum status {
    todo,
    inProgress,
    combleted
}

interface Task {

    id: number,
    name: string,
    descreption: string,
    date: string,
    priority: Priority,
    status: status
}
//  end interface

//  <-- kol el elment -->

let btnAdd = document.getElementById("add-task-btn") as HTMLButtonElement
let taskTitel = document.getElementById("task-title") as HTMLInputElement
let taskPriority = document.getElementById("task-priority") as HTMLSelectElement
let taskDate = document.getElementById("task-due-date") as HTMLInputElement
let taskDescreption = document.getElementById("task-description") as HTMLTextAreaElement
let submitBtn = document.getElementById("submit-btn") as HTMLButtonElement
let cancelBtn = document.getElementById("cancel-btn") as HTMLButtonElement
let closeModalBtn = document.getElementById("close-modal-btn") as HTMLButtonElement
let formTask = document.getElementById("task-form") as HTMLFormElement
let modalOverlay = document.getElementById("modal-overlay")
let toDoCol = document.getElementById("tasksTodo") 
let progressCol = document.getElementById("tasks-in-progress") 
let combletedCol = document.getElementById("tasks-completed") 
// console.log(taskTitel);
let AllTask: Task[] = loadData();




function loadData(): Task[] {
    const data = localStorage.getItem("tasks");
    if (!data) return [];

    const parsed = JSON.parse(data);
    return parsed.map((t: Task) => ({
        ...t,
        status: Number(t.status)
    }));
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(AllTask));
}
btnAdd.addEventListener("click",function(){
    modalOverlay?.classList.remove("hidden")
})

 
cancelBtn.onclick = cloesmodal;
closeModalBtn.onclick = cloesmodal;

function cloesmodal() {
    modalOverlay?.classList.add("hidden")
}

// يمنع الريلود و بحفظ كل حاجه
formTask.addEventListener('submit', (e) => {
    e.preventDefault();

    if (editTaskId !== null) {
        
        const task = AllTask.find(t => t.id === editTaskId);
        if (!task) return;

        task.name = taskTitel.value;
        task.descreption = taskDescreption.value;
        task.date = taskDate.value;
        task.priority = taskPriority.value as Priority;

        editTaskId = null; 
    } else {
       
        const newTask: Task = {
            id: Date.now(),
            name: taskTitel.value,
            descreption: taskDescreption.value,
            date: taskDate.value,
            priority: taskPriority.value as Priority,
            status: status.todo
        };
        AllTask.push(newTask);
    }

    save();
    render();
    cloesmodal();
    formTask.reset();
});


render()




// =====disblay data in HTML=========

function creatCared(task: Task ,index :number) {
    const card = document.createElement("div")
    card.innerHTML = ` <div class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 ring-2 ring-red-100 border-red-200"
                            data-task-id="task-1768976206449-fupvo25">
                            <!-- Top Bar -->
                            <div class="flex items-center justify-between mb-3">
                                <div class="flex items-center gap-2">
                                    <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                                    <span
                                        class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">${index +1}</span>
                                </div>
                                <div
                                    class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onclick="editTask(${task.id})"
                                        class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                                        data-task-id="task-1768976206449-fupvo25" title="Edit task">
                                        <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
                                    </button>
                                    <button onclick="deleteTask(${task.id})"
                                        class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                                        data-task-id="task-1768976206449-fupvo25" title="Delete task">
                                        <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
                                    </button>
                                </div>
                            </div>

                            <!-- Title -->
                            <h3 class="font-semibold text-slate-800 mb-2 leading-snug">
                                ${task.name}
                            </h3>

                            <!-- Description -->

                            <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">
                                ${task.descreption}
                            </p>

                            <!-- Tags Row -->
                            <div class="flex flex-wrap items-center gap-2 mb-4">
                                <!-- Priority Badge -->
                                <span
                                    class="bg-blue-50 text-blue-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
                                    <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                    Low
                                </span>

                                <span
                                    class="bg-red-100 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1">
                                    <i class="fa-solid fa-triangle-exclamation"></i>
                                    Overdue
                                </span>
                            </div>

                            <!-- Meta Info -->
                            <div
                                class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
                                <div class="flex items-center gap-1.5 text-red-500">
                                    <i class="fa-regular fa-calendar"></i>
                                    <span>Jan 21</span>
                                </div>

                                <div class="flex items-center gap-1.5" title="Created 1/21/2026, 8:16:46 AM">
                                    <i class="fa-regular fa-clock"></i>
                                    <span>1m ago</span>
                                </div>
                            </div>

                            <!-- Action Buttons -->
                            <div class="flex flex-wrap gap-2">
                                 ${task.status !==status.todo ? `<button
                                    onclick="changeState(${task.id} , ${status.todo})"
                                    class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200"
                                    data-task-id="task-1768976206449-fupvo25" data-status="in-progress">
                                    <i class="fa-solid fa-play pointer-events-none"></i>
                                    <span class="pointer-events-none">To DO</span>
                                </button>` :""}
                                   ${task.status !==status.combleted ? `<button
                                    onclick="changeState(${task.id} , ${status.combleted})"
                                    class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200"
                                    data-task-id="task-1768976206449-fupvo25" data-status="in-progress">
                                    <i class="fa-solid fa-play pointer-events-none"></i>
                                    <span class="pointer-events-none">Combleted</span>
                                </button>`:""}
                                   ${task.status !==status.inProgress ? `<button
                                    onclick="changeState(${task.id} , ${status.inProgress})"
                                    class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200"
                                    data-task-id="task-1768976206449-fupvo25" data-status="in-progress">
                                    <i class="fa-solid fa-play pointer-events-none"></i>
                                    <span class="pointer-events-none">Start</span>
                                </button>`:""}






                            </div>
                        </div>`





    return card

}

// ====chang colume======
function changeState(id: number, status: status):void {

    const task = AllTask.find((t) => {
        return t.id == id;
    });

    if (task)
        task.status = status;

    save();
    render();
}
// ===========بنلف ع كل الاعمده============
function render() {
    console.log("render works", AllTask);

    if (!toDoCol || !progressCol || !combletedCol) {
        return;
    }

    toDoCol.innerHTML = "";
    progressCol.innerHTML = "";
    combletedCol.innerHTML = "";

    AllTask.forEach((t,index) => {
        const card = creatCared(t ,index);

        if (t.status === status.combleted) {
            combletedCol.appendChild(card);
        } else if (t.status === status.inProgress) {
            progressCol.appendChild(card);
        } else {
            toDoCol.appendChild(card);
        }
    });
}
// ==========النهايه=========
// ======delete======
function deleteTask(id: number): void {
    AllTask = AllTask.filter(t => t.id !== id);
    save();
    render();
}
let editTaskId: number | null = null;
// ==end====

function editTask(id: number): void {
    const task = AllTask.find(t => t.id === id);
    if (!task) return;

    
    editTaskId = id;

    
    taskTitel.value = task.name;
    taskDescreption.value = task.descreption;
    taskDate.value = task.date;
    taskPriority.value = task.priority;

  
    modalOverlay?.classList.remove("hidden");
}

(window as any).editTask = editTask;


(window as any).deleteTask = deleteTask;


(window as any).changeState = changeState;
