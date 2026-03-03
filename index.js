const express = required("express");
const bcrypt = required("bcrypt");

const app = express();
app.use(express.json());

app.post("/api/auth/register", async (req, res) => {
    const {username, password} = req.body;

    if (!username || !password) {
        return res.status(400).json({
            error: "Username and password are required",
        })
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = {
        id: String(users.length+1),
        username,
        password,
    }

    users.push(user);

    res.status(201).json({
        id: user.id,
        username: user.username,
    });
});

app.post("/api/auth/login", async (req, res) => {
    const {username, password} = req.body;

    if (!username || !password) {
        return res.status(400).json({
            error: "Username and password are required",
        })
    }

    const user = findUserOr404(username, res);
    if (!user) return;
    isAuthentethicated = await verifyPassword(password,
        user.hashedPassword);
    if (isAuthentethicated)
    {
        res.status(200).json({ login: true });
    }
    else
    {
        res.status(401).json({ error: "not authentethicated" })
    }
});



const PORT = 3000;

const users = [];

const products = [];

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
})