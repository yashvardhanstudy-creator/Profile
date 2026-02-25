require("dotenv").config();

const express = require("express");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.static("views"));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const port = process.env.PORT_REAL || 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
