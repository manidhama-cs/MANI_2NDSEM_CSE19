function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Data received"), 300);
  });
}

async function main() {
  const message = await getMessage();
  console.log(message);
}

main().catch(console.error);
