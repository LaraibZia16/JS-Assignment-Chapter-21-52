// This code takes a positive integer input from the user and displays its rounded, floored, and ceiled values.
var userInput = prompt("Enter a positive integer:");

var num = Number(userInput);

document.write("<h2>Positive Integer Operations</h2>");
document.write("Number: " + num + "<br>");
document.write("Round: " + Math.round(num) + "<br>");
document.write("Floor: " + Math.floor(num) + "<br>");
document.write("Ceil: " + Math.ceil(num) + "<br>");

// This code takes a negative integer input from the user and displays its rounded, floored, and ceiled values.
var negativeInput = prompt("Enter a negative integer:");
var negNum = Number(negativeInput);

document.write("<h2>Negative Integer Operations</h2>");
document.write("Number: " + negNum + "<br>");
document.write("Round: " + Math.round(negNum) + "<br>");
document.write("Floor: " + Math.floor(negNum) + "<br>");
document.write("Ceil: " + Math.ceil(negNum) + "<br>");

// This code takes a number input from the user and displays its absolute value.
var userInput = prompt("Enter a number:");

var num = Number(userInput);

var absoluteValue = Math.abs(num);

document.write("<h2>Absolute Value</h2>");
document.write("Number: " + num + "<br>");
document.write("Absolute Value: " + absoluteValue);

// This code generates a random dice value between 1 and 6 and displays it.

var dice = Math.floor(Math.random() * 6) + 1;

document.write("<h2>Random Dice Value</h2>");
document.write("Random dice value: " + dice);

// This code generates a random number between 0 and 1 and simulates a coin toss, displaying the result as either "Heads" or "Tails".

var randomNumber = Math.random();

var coin = "";

if (randomNumber < 0.5) {
    coin = "Heads";
} else {
    coin = "Tails";
}

document.write("<h2>Random Coin Toss</h2>");
document.write("Coin result: " + coin);

// This code generates a random number between 1 and 100 and displays it.

var randomNumber = Math.floor(Math.random() * 100) + 1;

document.write("<h2>Random Number</h2>");
document.write("Random number: " + randomNumber);

// This code takes the user's weight input and displays it in kilograms.
var userInput = prompt("Enter your weight:");

var weight = parseFloat(userInput);

document.write("<h2>Your Weight</h2>");
document.write("Your weight is: " + weight + " kilograms");

// This code generates a random secret number between 1 and 10 and prompts the user to guess it. It then checks if the user's guess matches the secret number and displays an appropriate message.

var secretNumber = Math.floor(Math.random() * 10) + 1;

var userGuess = Number(prompt("Guess a number between 1 and 10:"));

if (userGuess === secretNumber) {
    alert("Congratulations! You guessed the correct number.");
} else {
    alert("Try again! The secret number was " + secretNumber);
}