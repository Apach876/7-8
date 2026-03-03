const express = required("express");
const bcrypt = required("bcrypt");

const app = express();
app.use(express.json());

const PORT = 3000;

const users = [];

const products = [];


app.post("/api/auth/register", async (req, res) => {
    const { email, password, first_name, last_name } = req.body;

    if (!email || !password || !first_name || !last_name) {
        return res.status(400).json({
            error: "Need all required fields",
        })
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = {
        id: String(users.length+1),
        email: email,
        passwordHash: passwordHash,
        first_name: first_name,
        last_name: last_name,
    }

    users.push(user);

    res.status(201).json({
        id: user.id,
        username: user.username,
    });
});

app.post("/api/auth/login", async (req, res) => {
    const {email, password, first_name, last_name} = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: "Email and password are required",
        })
    }

    const user = findUserOr404(email, res);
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

app.post("/api/products", async (req, res) => {
    const {title, category, description, price} = req.body;
    if (!title || !category || !description || !price ) {
        return res.status(400).json({ error : "Need all required fields"})
    }

    const product = {
        id: String(products.length+1),
        title: title,
        category: category,
        description: description,
        price: price,
    }

    products.push(product);

    res.status(201).json({
        id: product.id,
        title: product.title,
    })
})



app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
})