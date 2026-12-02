const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Fungsi tambah task
function addTask() {

    const taskText = input.value;

    if (taskText === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskText;

    // Klik untuk tandai selesai
    li.addEventListener("click", function() {
        li.classList.toggle("done");
    });

    // Double click untuk hapus
    li.addEventListener("dblclick", function() {
        li.remove();
    });

    list.appendChild(li);
    input.value = "";
}

// Klik tombol
button.addEventListener("click", addTask);

// Tekan Enter
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
