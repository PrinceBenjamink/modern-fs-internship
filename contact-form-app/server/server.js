const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

const port = 8000;

app.use(cors());
app.use(express.json());

// GET route
app.get("/", (req, res) => {
    res.send("Backend is running");
});

// POST route
app.post("/", (req, res) => {

    console.log(req.body);

    const newUser = req.body;

    // users.json path
    const filePath = path.join(__dirname, "users.json");

    // Read existing data
    let users = [];

    // Check if file exists
    if (fs.existsSync(filePath)) {

        const fileData = fs.readFileSync(
            filePath,
            "utf-8"
        );

        users = JSON.parse(fileData);
    }

    // Add new user
    users.push(newUser);

    // Write updated data
    fs.writeFileSync(
        filePath,
        JSON.stringify(users, null, 2)
    );

    res.json({
        msg: "Data saved successfully",
        data: newUser
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});