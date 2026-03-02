const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 4000;
const FILE = "posts.json";

if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, "[]");
}

// GET posts
app.get('/api/posts', (req, res) => {
    const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    res.json(posts);
});

// ADD post
app.post('/api/posts', (req, res) => {

    const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));

    const newPost = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content,
        author: req.body.author
    };

    posts.push(newPost);

    fs.writeFileSync(FILE, JSON.stringify(posts, null, 2));

    res.json(newPost);
});

// DELETE post
app.delete('/api/posts/:id', (req, res) => {

    let posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));

    const id = parseInt(req.params.id);

    posts = posts.filter(p => p.id !== id);

    fs.writeFileSync(FILE, JSON.stringify(posts, null, 2));

    res.json({ message: "Deleted" });
});

app.listen(PORT, () => {
    console.log("Server running at http://localhost:4000");
});