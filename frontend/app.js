
console.log("app.js loaded");
async function loadPosts() {

    try {

        const response = await fetch('http://localhost:3000/api/posts');

        const posts = await response.json();

        displayPosts(posts);

    } catch (error) {

        console.error("Error loading posts:", error);

    }

}


// Display posts on screen
function displayPosts(posts) {

    const container = document.getElementById('posts-container');

    // IMPORTANT: make sure container exists
    if (!container) {
        console.error("posts-container not found");
        return;
    }

    container.innerHTML = '';

    posts.forEach(post => {

        const div = document.createElement('div');

        div.className = "post-card";

        div.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <small>By ${post.author}</small>
            <br><br>
            <button class="btn btn-secondary" onclick="editPost(${post.id})">Edit</button>
            <button class="btn btn-danger" onclick="deletePost(${post.id})">Delete</button>
            <hr>
        `;

        container.appendChild(div);

    });

}


// Create post
async function createPost() {

    const title = prompt("Enter post title:");
    const author = prompt("Enter author name:");
    const content = prompt("Enter content:");

    if (!title || !author || !content) {
        alert("All fields required");
        return;
    }

    try {

        await fetch('http://localhost:3000/api/posts', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                title,
                author,
                content
            })

        });

        alert("Post created successfully");

        loadPosts(); // reload posts

    } catch (error) {

        console.error(error);

    }

}


// Delete post
async function deletePost(id) {

    await fetch(`http://localhost:3000/api/posts/${id}`, {
        method: 'DELETE'
    });

    loadPosts();

}


// Edit post
async function editPost(id) {

    const title = prompt("New title:");
    const author = prompt("New author:");
    const content = prompt("New content:");

    if (!title || !author || !content) return;

    await fetch(`http://localhost:3000/api/posts/${id}`, {

        method: 'PUT',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            title,
            author,
            content
        })

    });

    loadPosts();

}


// Make functions global
window.createPost = createPost;
window.deletePost = deletePost;
window.editPost = editPost;


loadPosts();
