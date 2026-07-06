let data = JSON.parse(localStorage.getItem("planner")) || {
  monthly: [],
  weekly: [],
  daily: [],
  resources: []
};

// TAB SYSTEM
function showTab(tab) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.getElementById(tab).classList.add("active");
}

// ADD TASKS
function addTask(type) {
  const input = document.getElementById(type + "Input");
  if (!input.value) return;

  data[type].push({
    text: input.value,
    time: Date.now()
  });

  input.value = "";
  save();
  render();
  notify("New " + type + " task added!");
}

// ADD LINKS
function addLink() {
  const title = document.getElementById("linkTitle").value;
  const url = document.getElementById("linkURL").value;

  if (!title || !url) return;

  data.resources.push({ title, url });
  save();
  render();
}

// RENDER
function render() {
  renderList("monthly");
  renderList("weekly");
  renderList("daily");
  renderResources();
}

function renderList(type) {
  const list = document.getElementById(type + "List");
  list.innerHTML = "";

  data[type].forEach((item, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.text}
      <button onclick="removeItem('${type}', ${i})">❌</button>
    `;
    list.appendChild(li);
  });
}

function renderResources() {
  const list = document.getElementById("resourceList");
  list.innerHTML = "";

  data.resources.forEach((r, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${r.url}" target="_blank">${r.title}</a>
    <button onclick="removeResource(${i})">❌</button>`;
    list.appendChild(li);
  });
}

// REMOVE
function removeItem(type, i) {
  data[type].splice(i, 1);
  save();
  render();
}

function removeResource(i) {
  data.resources.splice(i, 1);
  save();
  render();
}

// SAVE
function save() {
  localStorage.setItem("planner", JSON.stringify(data));
}

// NOTIFICATION
function notify(msg) {
  if (Notification.permission === "granted") {
    new Notification(msg);
  }
}

// ASK PERMISSION
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

// AUTO LOAD
render();