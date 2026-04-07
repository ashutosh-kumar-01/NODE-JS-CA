const express = require("express");
const { body, validationResult } = require("express-validator");

const app = express();
app.use(express.json());

app.post(
  "/signup",

  body("email").isEmail(),
  body("password").isLength({ min: 6 }),

  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.json(errors.array());
    }

    res.send("Signup Successful");
  },
);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
