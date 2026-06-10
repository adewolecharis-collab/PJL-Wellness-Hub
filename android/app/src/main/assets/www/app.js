(function () {
  'use strict';

  var STORAGE_KEY = 'taskflowlite_tasks';
  var tasks = [];
  var currentFilter = 'all';

  var form = document.getElementById('task-form');
  var input = document.getElementById('task-input');
  var list = document.getElementById('task-list');
  var emptyState = document.getElementById('empty-state');
  var activeCountEl = document.getElementById('active-count');
  var completedCountEl = document.getElementById('completed-count');
  var filterButtons = document.querySelectorAll('.filter-btn');

  function loadTasks() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      tasks = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(tasks)) tasks = [];
    } catch (e) {
      tasks = [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function getFilteredTasks() {
    if (currentFilter === 'active') {
      return tasks.filter(function (t) { return !t.completed; });
    }
    if (currentFilter === 'completed') {
      return tasks.filter(function (t) { return t.completed; });
    }
    return tasks;
  }

  function updateStats() {
    var active = tasks.filter(function (t) { return !t.completed; }).length;
    var completed = tasks.filter(function (t) { return t.completed; }).length;
    activeCountEl.textContent = active + ' active';
    completedCountEl.textContent = completed + ' completed';
  }

  function render() {
    var filtered = getFilteredTasks();
    list.innerHTML = '';

    filtered.forEach(function (task) {
      var li = document.createElement('li');
      li.className = 'task-item' + (task.completed ? ' completed' : '');
      li.dataset.id = task.id;

      var checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-checkbox';
      checkbox.checked = task.completed;
      checkbox.setAttribute('aria-label', 'Mark task as ' + (task.completed ? 'incomplete' : 'complete'));
      checkbox.addEventListener('change', function () {
        toggleTask(task.id);
      });

      var text = document.createElement('span');
      text.className = 'task-text';
      text.textContent = task.text;

      var deleteBtn = document.createElement('button');
      deleteBtn.className = 'btn btn-delete';
      deleteBtn.textContent = '🗑️';
      deleteBtn.setAttribute('aria-label', 'Delete task');
      deleteBtn.addEventListener('click', function () {
        deleteTask(task.id);
      });

      li.appendChild(checkbox);
      li.appendChild(text);
      li.appendChild(deleteBtn);
      list.appendChild(li);
    });

    var showEmpty = filtered.length === 0;
    emptyState.classList.toggle('hidden', !showEmpty);
    updateStats();
  }

  function addTask(text) {
    var trimmed = text.trim();
    if (!trimmed) return;

    tasks.unshift({
      id: generateId(),
      text: trimmed,
      completed: false,
      createdAt: Date.now()
    });

    saveTasks();
    render();
  }

  function toggleTask(id) {
    var task = tasks.find(function (t) { return t.id === id; });
    if (task) {
      task.completed = !task.completed;
      saveTasks();
      render();
    }
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (t) { return t.id !== id; });
    saveTasks();
    render();
  }

  function setFilter(filter) {
    currentFilter = filter;
    filterButtons.forEach(function (btn) {
      var isActive = btn.dataset.filter === filter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    render();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    addTask(input.value);
    input.value = '';
    input.focus();
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setFilter(btn.dataset.filter);
    });
  });

  loadTasks();
  render();
})();
