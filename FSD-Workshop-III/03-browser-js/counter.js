let count = 0;
const output = document.querySelector("#count");

function render() {
  output.textContent = String(count);
}

document.querySelector("#increase").addEventListener("click", () => {
  count += 1;
  render();
});

document.querySelector("#decrease").addEventListener("click", () => {
  count -= 1;
  render();
});

document.querySelector("#reset").addEventListener("click", () => {
  count = 0;
  render();
});
