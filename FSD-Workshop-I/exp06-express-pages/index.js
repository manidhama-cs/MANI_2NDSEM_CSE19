// Experiment 6: Express routes serving separate HTML files via fs.
const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");

const app = express();
const pages = {
  "/": "home.html",
  "/about": "about.html",
  "/contact": "contact.html"
};

for (const [route, filename] of Object.entries(pages)) {
  app.get(route, async (_request, response, next) => {
    try {
      const html = await fs.readFile(path.join(__dirname, "pages", filename), "utf8");
      response.type("html").send(html);
    } catch (error) {
      next(error);
    }
  });
}

app.listen(3002, () => console.log("Pages: http://localhost:3002"));
