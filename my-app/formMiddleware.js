const express = require("express");

const app = express();

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Custom middleware
function logger(req, res, next) {
    console.log("Form request received");
    next();
}

// Show form
app.get("/", (req, res) => {
    res.send(`
        <h2>Signup Form</h2>
        <form method="POST" action="/submit">
            Name: <input type="text" name="name"><br><br>
            Email: <input type="email" name="email"><br><br>
            <button type="submit">Submit</button>
        </form>
    `);
});

// Form submission with middleware
app.post("/submit", logger, (req, res) => {

    const name = req.body.name;
    const email = req.body.email;

    res.send(`Form Submitted <br> Name: ${name} <br> Email: ${email}`);

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});