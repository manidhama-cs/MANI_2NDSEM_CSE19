const input = document.querySelector("#taskInput");
const button = document.querySelector("#addButton");
const list = document.querySelector("#taskList");

button.addEventListener("click", () => {
  const task = input.value.trim();
  if (!task) return;

  const item = document.createElement("li");
  item.textContent = task;
  list.append(item);
  input.value = "";
  input.focus();
});
