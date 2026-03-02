function createFormField(labelText) {

    const div = document.createElement("div");

    div.className = "form-field";

    const label = document.createElement("label");

    label.innerText = labelText;

    const input = document.createElement("input");

    input.className = "input";

    div.appendChild(label);

    div.appendChild(input);

    return div;
}