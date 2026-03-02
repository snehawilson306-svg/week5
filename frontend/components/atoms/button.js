function createButton(text, type = "primary") {

    const button = document.createElement("button");

    button.className = "btn";

    if (type === "danger") {

        button.classList.add("btn-danger");

    }

    if (type === "secondary") {

        button.classList.add("btn-secondary");

    }

    button.innerText = text;

    return button;
}