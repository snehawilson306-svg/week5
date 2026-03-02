function createPostCard(title, content, author) {

    const card = document.createElement("div");

    card.className = "post-card";

    const h3 = document.createElement("h3");

    h3.innerText = title;

    const p = document.createElement("p");

    p.innerText = content;

    const small = document.createElement("small");

    small.innerText = "By " + author;

    card.appendChild(h3);

    card.appendChild(p);

    card.appendChild(small);

    return card;
}