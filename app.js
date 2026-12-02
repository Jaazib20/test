require('dotenv').config();

const express = require('express');
const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());

const users = [];

// POST: Create a user
app.post('/api/users', (req, res) => {
    const userData = req.body;

    if (!userData.name || !userData.email) {
        return res.status(400).json({
            error: 'Name and Email are required'
        });
    }

    const newUser = {
        id: users.length + 1,
        name: userData.name,
        email: userData.email,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

// GET: Retrieve users
app.get('/api/users', (req, res) => {
    res.json(users);
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});