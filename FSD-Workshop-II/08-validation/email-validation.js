function isValidEmail(value) {
  if (typeof value !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

console.log(isValidEmail("student@example.com"));
console.log(isValidEmail("not-an-email"));
