//This is a simple click event example
function showAlert() {
    alert("You clicked the link!");
}

// This is an image click event example
function showMessage() {
    alert("Thanks for purchasing a mobile phone!");
}

// This is a table with delete functionality
function deleteRow(button) {
    button.parentNode.parentNode.remove();
}

// This is an image hover effect example
function changeImage(image) {
    image.src = image.getAttribute("data-hover");
}

function restoreImage(image) {
    image.src = image.getAttribute("data-original");
}

//This is a counter with increase and decrease functionality
var count = 0;

function increaseCounter() {
    count++;
    document.getElementById("counter").innerHTML = count;
}

function decreaseCounter() {
    count--;
    document.getElementById("counter").innerHTML = count;
}
