const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("CI/CD Pipeline Successfully Deployed!");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

module.exports = app;