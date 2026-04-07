const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
app.use(cookieParser());

// set cookie
app.get("/setcookie", (req, res) => {
    res.cookie("user", "Ashutosh");
    res.send("Cookie Set");
});

// read cookie
app.get("/getcookie", (req, res) => {
    res.send("Cookie Value: " + req.cookies.user);
});

// delete cookie
app.get("/deletecookie", (req, res) => {
    res.clearCookie("user");
    res.send("Cookie Deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});