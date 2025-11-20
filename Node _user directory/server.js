const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
// app.use(express.static("public"));

// Dummy user data
const users = Array.from({ length: 150 }).map((_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    age: 20 + (i % 50),
    role: ["Admin", "Member", "Guest"][i % 3],
}));

// GET /users?page=&limit=&search=
app.get("/users", (req, res) => {
    let { page = 1, limit = 10, search = "" } = req.query;
    page = Number(page);
    limit = Number(limit);

    let filtered = users.filter(
        u =>
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase())
    );

    const start = (page - 1) * limit;
    const end = start + limit;

    res.json({
        total: filtered.length,
        page,
        limit,
        users: filtered.slice(start, end),
    });
});

// GET /users/:id
app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
});

app.listen(5000, () => console.log("Server running on port 5000"));
