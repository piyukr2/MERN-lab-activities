document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("task-form");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Task creation
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        if (taskText !== "") {
            const li = document.createElement("li");
            li.textContent = taskText;
            li.setAttribute("draggable", "true");

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.classList.add("remove-btn");
            li.appendChild(removeBtn);

            taskList.appendChild(li);
            taskInput.value = "";
        }
    });

    // Task removal (event delegation)
    taskList.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-btn")) {
            const taskItem = e.target.parentElement;
            taskList.removeChild(taskItem);
        }
    });

    // Drag and drop functionality
    let draggedItem = null;

    taskList.addEventListener("dragstart", (e) => {
        if (e.target.tagName === "LI") {
            draggedItem = e.target;
            setTimeout(() => e.target.classList.add("dragging"), 0);
        }
    });

    taskList.addEventListener("dragend", (e) => {
        if (e.target.tagName === "LI") {
            e.target.classList.remove("dragging");
            draggedItem = null;
        }
    });

    taskList.addEventListener("dragover", (e) => {
        e.preventDefault();
        const afterElement = getDragAfterElement(taskList, e.clientY);
        if (draggedItem) {
            if (afterElement == null) {
                taskList.appendChild(draggedItem);
            } else {
                taskList.insertBefore(draggedItem, afterElement);
            }
        }
    });

    function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll("li:not(.dragging)")];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }
});

