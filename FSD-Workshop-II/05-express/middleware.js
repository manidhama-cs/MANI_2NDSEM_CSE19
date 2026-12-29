const express = require("express");
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

app.post("/echo", (req, res) => {
  res.status(200).json({ received: req.body });
});

app.listen(3000, () => console.log("Listening on 3000"));
