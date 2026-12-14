// ===== CAREER BRIDGE BACKEND =====
// A backend is a program that runs on a computer (server),
// listens for requests from the website, and sends back answers.

const express = require("express");   // makes building a server easy
const bcrypt = require("bcryptjs");   // scrambles passwords so nobody can read them
const fs = require("fs");             // lets us read/write files
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const USERS_FILE = path.join(__dirname, "data", "users.json");

app.use(express.json());                                  // understand data sent by the website
app.use(express.static(path.join(__dirname, "public")));  // show our HTML/CSS/JS pages

// ----- Helper functions: our "database" is just a file -----
function readUsers() {
  return JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
}
function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// ----- REGISTER: POST /api/register -----
app.post("/api/register", (req, res) => {
  const { name, email, password, role, language } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please fill all required fields." });
  }

  const users = readUsers();

  if (users.some(u => u.email === email)) {
    return res.status(400).json({ message: "Email already registered. Please Login." });
  }

  users.push({
    name,
    email,
    password: bcrypt.hashSync(password, 10), // store the scrambled password, never the real one
    role,
    language
  });
  saveUsers(users);

  res.json({ message: "Registration successful! Please Login." });
});

// ----- LOGIN: POST /api/login -----
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = readUsers().find(u => u.email === email);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: "Invalid Email or Password!" });
  }

  // send back user details (but NOT the password)
  res.json({
    user: { name: user.name, email: user.email, role: user.role, language: user.language }
  });
});

// ----- Start the server -----
app.listen(PORT, () => {
  console.log("Career Bridge running at http://localhost:" + PORT);
});
