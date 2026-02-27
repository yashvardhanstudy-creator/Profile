require("dotenv").config();
const path = require("path");
const express = require("express");
const profiles = require("./json/profiles.json");

const app = express();
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Using Bootstrap and jQuery from node_modules
app.use(
  "/css",
  express.static(path.join(__dirname, "node_modules/bootstrap/dist/css")),
);
app.use(
  "/js",
  express.static(path.join(__dirname, "node_modules/bootstrap/dist/js")),
);
app.use(
  "/js",
  express.static(path.join(__dirname, "node_modules/jquery/dist")),
);

app.get("/", (req, res) => {
  // console.log(profiles.profiles);
  res.render("index.ejs", { profiles: profiles.profiles });
});

app.get("/profile/:id", (req, res) => {
  const id = req.params.id;
  const profile = profiles.profiles.find((p) => p.name === id);
  if (profile) {
    res.render("profile.ejs", { profile });
  } else {
    res.status(404).send("Profile not found");
  }
});

const port = process.env.PORT_REAL || 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
