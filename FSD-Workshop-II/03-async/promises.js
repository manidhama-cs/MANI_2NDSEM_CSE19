function wait(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Finished waiting"), milliseconds);
  });
}

wait(300).then((message) => console.log(message));
