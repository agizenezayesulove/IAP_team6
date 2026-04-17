
import express from 'express';
import authRoute from './routes/authRoute.js'
const app = express();
const port=3000;
app.use(express.json ());
app.use('/',authRoute)

app.listen(port, ()=>{
    console.log(`server is running at http://localhost${port}`);
});





/*const express = require("express");


const fs = require("fs");

const app = express();
app.use(express.json());

function getUsers() {
    const data = fs.readFileSync("users.json");
    return JSON.parse(data);
}

function saveUsers(users) {
    fs.writeFileSync("users.json", JSON.stringify(users, null,2));
}

app.post("/signup", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Enter your username and password" });
    }



app.post("/signup", (req, res) => {

    if (!req.body) {
        return res.status(400).json({ message: "No data received" });
    }

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Enter your usrname and password" });
    }

});




    const users = getUsers();


    const userExists = users.find(u => u.username === username);
    if (userExists) {
        return res.status(400).json({ message: "User asanzwe ahari" });
    }

    const newUser = {
        id: Date.now(),
        username,
        password
    };

    users.push(newUser);
    saveUsers(users);

    res.json({ message: "Signup successful", user: newUser });
});

app.get("/", (req, res) => {
    res.send("Server iri gukora neza 🚀");
});

app.get("/signup", (req, res) => {
    res.send("Please use POST to signup");
});

app.listen(3000, () => {
    console.log("Server iri gukora kuri http://localhost:3000");
});*/