async function loadData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const todo = await response.json();
    console.log(todo);
  } catch (error) {
    console.error("Unable to load data:", error.message);
  }
}

loadData();
