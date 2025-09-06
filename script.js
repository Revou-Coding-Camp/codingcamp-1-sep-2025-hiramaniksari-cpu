document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todoForm');
    const todoInput = document.getElementById('todoInput');
    const dateInput = document.getElementById('dateInput');
    const todoTableBody = document.getElementById('todoTableBody');
    const filterOption = document.getElementById('filterOption');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // Fungsi untuk menyimpan data ke Local Storage
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Fungsi untuk membuat baris tabel to-do
    function createTodoRow(todo) {
        const tr = document.createElement('tr');
        tr.className = `task-row ${todo.completed ? 'completed' : ''} hover:bg-gray-50 transition-colors`;
        tr.dataset.id = todo.id;

        // Kolom Tugas
        const taskTd = document.createElement('td');
        taskTd.className = 'py-3 px-4';
        const taskText = document.createElement('p');
        taskText.className = 'task-text font-medium text-gray-800';
        taskText.textContent = todo.text;
        taskTd.appendChild(taskText);

        // Kolom Tenggat Waktu
        const dateTd = document.createElement('td');
        dateTd.className = 'py-3 px-4 text-gray-600 text-sm';
        dateTd.textContent = todo.date;

        // Kolom Status
        const statusTd = document.createElement('td');
        statusTd.className = 'py-3 px-4';
        const statusBadge = document.createElement('span');
        statusBadge.className = `status-badge ${todo.completed ? 'completed' : 'pending'}`;
        statusBadge.textContent = todo.completed ? 'Selesai' : 'Belum Selesai';
        statusTd.appendChild(statusBadge);

        // Kolom Aksi
        const actionsTd = document.createElement('td');
        actionsTd.className = 'py-3 px-4 space-x-2';
        
        const completeBtn = document.createElement('button');
        completeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600 hover:text-green-800 transition-colors" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>`;
        completeBtn.title = 'Tandai Selesai';
        completeBtn.onclick = () => toggleComplete(todo.id);

        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-600 hover:text-red-800 transition-colors" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z" clip-rule="evenodd" /></svg>`;
        deleteBtn.title = 'Hapus Tugas';
        deleteBtn.onclick = () => deleteTodo(todo.id);

        actionsTd.appendChild(completeBtn);
        actionsTd.appendChild(deleteBtn);

        tr.appendChild(taskTd);
        tr.appendChild(dateTd);
        tr.appendChild(statusTd);
        tr.appendChild(actionsTd);

        return tr;
    }

    // Fungsi untuk me-render daftar to-do
    function renderTodos() {
        todoTableBody.innerHTML = '';
        const filteredTodos = getFilteredTodos();
        filteredTodos.forEach(todo => {
            todoTableBody.appendChild(createTodoRow(todo));
        });
        saveTodos();
    }

    // Fungsi untuk menambah to-do baru
    function addTodo(e) {
        e.preventDefault();
        const todoText = todoInput.value.trim();
        const todoDate = dateInput.value;

        if (todoText && todoDate) {
            const newTodo = {
                id: Date.now(),
                text: todoText,
                date: todoDate,
                completed: false
            };
            todos.push(newTodo);
            todoInput.value = '';
            dateInput.value = '';
            renderTodos();
        }
    }

    // Fungsi untuk menandai to-do sebagai selesai
    function toggleComplete(id) {
        todos = todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        renderTodos();
    }

    // Fungsi untuk menghapus to-do
    function deleteTodo(id) {
        todos = todos.filter(todo => todo.id !== id);
        renderTodos();
    }

    // Fungsi untuk memfilter to-do berdasarkan opsi
    function getFilteredTodos() {
        const filterValue = filterOption.value;
        if (filterValue === 'completed') {
            return todos.filter(todo => todo.completed);
        } else if (filterValue === 'pending') {
            return todos.filter(todo => !todo.completed);
        } else {
            return todos;
        }
    }

    // Event listener
    todoForm.addEventListener('submit', addTodo);
    filterOption.addEventListener('change', renderTodos);
    
    // Muat to-do dari Local Storage saat halaman pertama kali dimuat
    renderTodos();
});