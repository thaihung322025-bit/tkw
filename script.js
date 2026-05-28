const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const count = document.getElementById("count");

let total = 0;

addBtn.addEventListener("click", function () {

    const taskText = taskInput.value;

    if (taskText === "") {
        alert("Vui lòng nhập công việc!");
        return;
    }

    // Tạo thẻ li
    const li = document.createElement("li");

    // Nội dung công việc
    const span = document.createElement("span");
    span.textContent = taskText;

    // Đánh dấu hoàn thành
    span.addEventListener("click", function () {
        span.classList.toggle("completed");
    });

    // Nút xóa
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        li.remove();

        total--;
        count.textContent = total;
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    total++;
    count.textContent = total;

    taskInput.value = "";
});