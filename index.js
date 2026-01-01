const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/data", (req, res) => {
  res.send("hello from data route");
});

app.listen(port, () => {
  console.log(`example on listening on port ${port}`);
});
