const KEY = "fsd-demo-theme";

function saveTheme(theme) {
  if (!["light", "dark"].includes(theme)) {
    throw new Error("Unsupported theme");
  }
  localStorage.setItem(KEY, theme);
}

function readTheme() {
  return localStorage.getItem(KEY) || "light";
}

saveTheme("dark");
console.log("Saved theme:", readTheme());
