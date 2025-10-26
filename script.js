const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const todoContainer = document.getElementById("todoContainer");
const doneContainer = document.getElementById("doneContainer");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const currentTime = document.getElementById("currentTime");

// Fungsi untuk menampilkan waktu real-time
function updateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  currentTime.textContent = now.toLocaleDateString("id-ID", options);
}
setInterval(updateTime, 1000);
updateTime();

// Tambah Tugas
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  const priority = document.getElementById("priority").value;

  if (taskText === "") {
    alert("Tugas tidak boleh kosong!");
    return;
  }

  const taskDiv = document.createElement("div");
  taskDiv.classList.add("todo-item", priority);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.textContent = taskText;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Hapus";
  delBtn.classList.add("delete-btn");

  // Event: Coret & Pindahkan ke DONE
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      span.style.textDecoration = "line-through";
      doneContainer.appendChild(taskDiv);
    } else {
      span.style.textDecoration = "none";
      todoContainer.appendChild(taskDiv);
    }
  });

  // Event: Hapus task
  delBtn.addEventListener("click", () => {
    taskDiv.remove();
  });

  taskDiv.appendChild(checkbox);
  taskDiv.appendChild(span);
  taskDiv.appendChild(delBtn);

  todoContainer.appendChild(taskDiv);
  taskInput.value = "";
});

// Hapus Semua Task
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Apakah kamu yakin ingin menghapus semua tugas?")) {
    todoContainer.innerHTML = "";
    doneContainer.innerHTML = "";
  }
});
