const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken'); 

const app = express();
app.use(cors());
app.use(express.json());

// 1. MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/Crud")
    .then(() => console.log("DB Connected Successfully"))
    .catch(err => console.log("DB Connection Error:", err));

// 2. Models

// CRUD Model (Table data ke liye)
const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});
const UserModel = mongoose.model("users", UserSchema);

// AUTH Model (Login/Signup ke liye - Name aur Phone add kiya gaya)
const AuthSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    password: { type: String, required: true }
});
const AuthModel = mongoose.model("auths", AuthSchema);

// 3. AUTH ROUTES

// Route: Register (Name aur Phone Number ke saath)
app.post("/register", async (req, res) => {
    const { name, email, phone, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await AuthModel.create({ 
            name, 
            email, 
            phone, 
            password: hashedPassword 
        });
        res.json({ status: "Success", user: newUser });
    } catch (err) {
        res.status(400).json({ error: "Data missing" });
    }
});

// Route: Login
app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await AuthModel.findOne({ email });
        if (user) {
            const passwordMatch = await bcrypt.compare(password, user.password);
            if (passwordMatch) {
                const token = jwt.sign({ id: user._id }, "jwt_secret_key", { expiresIn: "1d" });
                res.json({ status: "Success", token });
            } else {
                res.json({ status: "Error", message: " Wrong Password" });
            }
        } else {
            res.json({ status: "Error", message: "User not found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
});

// 4. CRUD ROUTES (No changes here)

app.get("/", (req, res) => {
    UserModel.find({})
        .then(users => res.json(users))
        .catch(err => res.status(400).json(err));
});

app.post("/createUser", (req, res) => {
    UserModel.create(req.body)
        .then(user => res.json(user))
        .catch(err => res.status(400).json(err));
});

app.get("/getUser/:id", (req, res) => {
    const id = req.params.id;
    UserModel.findById({_id: id})
        .then(user => res.json(user))
        .catch(err => res.status(400).json(err));
});

app.put("/updateUser/:id", (req, res) => {
    const id = req.params.id;
    UserModel.findByIdAndUpdate({_id: id}, {
        name: req.body.name, 
        email: req.body.email, 
        age: req.body.age
    })
    .then(user => res.json(user))
    .catch(err => res.status(400).json(err));
});

app.delete("/deleteUser/:id", (req, res) => {
    const id = req.params.id;
    UserModel.findByIdAndDelete({_id: id})
        .then(result => res.json(result))
        .catch(err => res.status(400).json(err));
});

// 5. Server Start
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});