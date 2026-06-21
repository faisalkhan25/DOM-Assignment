const form = document.querySelector("form");


const task = document.querySelector(".task");

const taskData = [];


const ui = () => {
    task.innerHTML = "";

    taskData.forEach( (elem) => {
        task.innerHTML += `<div class="task-card">

                <h3>Task- <span>${elem.taskName}</span></h3>
                <p>${elem.taskCategory}</p>

            </div>`
    });
}

form.addEventListener('submit', (e) => {

    e.preventDefault();

    let formData = new FormData(form);

    let taskName = formData.get("title");
    let taskCategory = formData.get("category");

    let obj = {
        taskName,
        taskCategory
    }

    taskData.push(obj);
    ui();

    form.reset();
});