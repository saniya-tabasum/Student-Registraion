const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.redirect("/login");
});

app.get("/login", (req, res) => {
  res.sendFile(__dirname + "/views/login.html");
});

app.get("/register", (req, res) => {
  res.sendFile(__dirname + "/views/register.html");
});

app.get("/home", (req, res) => {
  res.sendFile(__dirname + "/views/home.html");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
