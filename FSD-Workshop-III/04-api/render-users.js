const button = document.querySelector("#load");
const status = document.querySelector("#status");
const list = document.querySelector("#users");

button.addEventListener("click", async () => {
  status.textContent = "Loading...";
  list.replaceChildren();

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    const users = await response.json();
    for (const user of users) {
      const item = document.createElement("li");
      item.textContent = `${user.name} — ${user.email}`;
      list.append(item);
    }
    status.textContent = `${users.length} users loaded.`;
  } catch (error) {
    status.textContent = error.message;
  }
});
