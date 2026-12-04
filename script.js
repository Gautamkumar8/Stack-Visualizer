
let stack = [];
let maxSize = 5;

function updateUI() {

    let stackDiv = document.getElementById("stack");

    stackDiv.innerHTML = "";

    if (stack.length === 0) {
        stackDiv.innerHTML =
        '<div class="empty">Your stack is empty</div>';
    }

    for (let i = stack.length - 1; i >= 0; i--) {

        let item = document.createElement("div");

        item.className = "stack-item";
        item.innerText = stack[i];

        stackDiv.appendChild(item);
    }

    document.getElementById("top").innerText =
    stack.length - 1;

    document.getElementById("size").innerText =
    stack.length;

    document.getElementById("space").innerText =
    maxSize - stack.length;

    document.getElementById("topElement").innerText =
    stack.length === 0 ? "None" : stack[stack.length - 1];
}

function pushElement() {

    let input = document.getElementById("value");
    let value = input.value;

    if (value.trim() === "") {
        showMessage("Please enter a number!");
        return;
    }

    if (stack.length === maxSize) {
        showMessage("Stack Overflow!");
        return;
    }

    stack.push(Number(value));

    showMessage(value + " pushed successfully!");

    input.value = "";

    updateUI();
}

function popElement() {

    if (stack.length === 0) {
        showMessage("Stack Underflow!");
        return;
    }

    let removed = stack.pop();

    showMessage(removed + " popped successfully!");

    updateUI();
}

function peekElement() {

    if (stack.length === 0) {
        showMessage("Stack is Empty!");
        return;
    }

    showMessage("Top Element: " + stack[stack.length - 1]);
}

function displayStack() {

    updateUI();

    if (stack.length === 0) {
        showMessage("Stack is Empty!");
    } else {
        showMessage("Displaying all stack elements!");
    }
}

function showMessage(message) {
    document.getElementById("message").innerText = message;
}

updateUI();
