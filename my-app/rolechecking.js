const express = require("express");
const app = express();

function auth(req, res, next) {
  console.log("Auth middleware");
  req.user = { role: "super-admin" };

  next();
}

function roleCheck(req, res, next) {
  if (req.user.role === "super-admin") {
    next();
  } else {
    res.send("Access Denied");
  }
}

function log(req, res, next) {
  console.log("Route accessed");

  next();
}

app.get("/admin", auth, roleCheck, log, (req, res) => {
  res.send("Admin Panel");
});

// app.listen(3000, () => console.log("Server running"));
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
