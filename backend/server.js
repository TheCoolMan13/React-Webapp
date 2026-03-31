const express = require('express');
const cors = require('cors');
// npx nodemon server.js
const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Allows React to talk to Express
app.use(express.json()); // Allows Express to understand JSON data from React

// 1. This is our temporary "Database"
let users = [
    { id: 1, UserId: 'Mom', UserAge: 23 },
    { id: 2, UserId: 'Dad', UserAge: 25 },
    { id: 3, UserId: 'Bob', UserAge: 30 },
];


app.patch('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { UserId, UserAge } = req.body;

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    if (UserId !== undefined) user.UserId = UserId;
    if (UserAge !== undefined) user.UserAge = UserAge;

    res.json({
        message: "User updated",
        user
    });
});

// 2. GET Route: Send all users to the frontend
app.get('/api/users', (req, res) => {
    res.json(users);
});

app.post('/api/users', (req, res) => {
    const newUser = {
        id: Date.now(), // quick unique id
        ...req.body
    };

    users.push(newUser);

    res.status(201).json({
        message: "User added",
        user: newUser
    });
});


// 3. Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});