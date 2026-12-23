const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const FILE = "data.json";

// Initialize file
if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, "[]");
}

// Submit API
app.post("/submit", (req, res) => {
    const newData = req.body;

    const data = JSON.parse(fs.readFileSync(FILE));
    data.push(newData);

    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

    res.json({ message: "Message saved successfully!" });
});

// View data in table
app.get("/data", (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));

    let table = `
    <h2>Submitted Data</h2>
    <table border="1" cellpadding="10">
        <tr>
            <th>Name</th>   
            <th>Email</th>
            <th>Message</th>
        </tr>
    `;

    data.forEach(d => {
        table += `
        <tr>
            <td>${d.name}</td>
            <td>${d.email}</td>
            <td>${d.message}</td>
        </tr>
        `;
    });

    table += "</table>";
    res.send(table);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});