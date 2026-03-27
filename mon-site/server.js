const express = require("express");
const fs = require("fs");
const path = require("path");
const session = require("express-session");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
    secret: "secret123",
    resave: false,
    saveUninitialized: true
}));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});

app.post("/login", (req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    const baseDir = path.join(__dirname, "data");
    if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir);

    const userDir = path.join(baseDir, email);
    if (!fs.existsSync(userDir)) fs.mkdirSync(userDir);

    const infoText = "Email: " + email + "\nPassword: " + password + "\nDate: " + new Date();
    fs.writeFileSync(path.join(userDir, "info.txt"), infoText);

    req.session.user = email;
    res.redirect("/ilyas");
});

app.get("/ilyas", (req, res) => {
    if (!req.session.user) return res.redirect("/");
    res.send(`<h1>Bienvenue ${req.session.user}</h1><a href="/logout">Se déconnecter</a>`);
});

app.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("http://localhost:3000");
});