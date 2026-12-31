// Counter (Steps 48-49)
const display = document.querySelector("#count-display");
const addButton = document.querySelector("#add-btn");
const subtractButton = document.querySelector("#subtract-btn");
const resetButton = document.querySelector("#reset-btn");

let count = 0;

function addOne() {
    count += 1;
    display.textContent = count;
}

function subtractOne() {
    count -= 1;
    display.textContent = count;
}

function resetCount() {
    count = 0;
    display.textContent = count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

// Live greeting preview (Step 50) 
const previewInput = document.querySelector("#preview-name");
const greetingPreview = document.querySelector("#greeting-preview");

previewInput.addEventListener("input", () => {
    const typedName = previewInput.value.trim();
    greetingPreview.textContent = typedName ? `Hello, ${typedName}!` : "Hello, !";
});

// Sign-up form (Steps 51 - 55)
const form = document.querySelector("#signup-form");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    if (name === "" || !email.includes("@")) {
        message.textContent = "Please enter your name and a valid email.";
        message.className = "error";
    } else {
        message.textContent = `Thanks, ${name}! You are signed up.`;
        message.className = "success";
        form.reset();
    }
});