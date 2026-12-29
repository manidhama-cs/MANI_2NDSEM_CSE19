const form = document.querySelector("#signup");
const username = document.querySelector("#username");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!username.checkValidity()) {
    message.textContent = "Enter a username with at least 3 characters.";
    username.focus();
    return;
  }

  message.textContent = "Input looks valid.";
});
