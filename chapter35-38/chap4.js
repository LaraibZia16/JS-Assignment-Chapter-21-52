// This function displays the current date and time in the document. It creates a new Date object and writes it to the document using document.write().
function showDateTime() {
    var currentDate = new Date();
    
    document.write("Current Date and Time: ");
    document.write(currentDate + "<br><br>");
}

showDateTime();

// This function prompts the user for their first and last name, and then greets them with a personalized message. It uses the prompt() function to get user input and document.write() to display the greeting.
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

function greetUser(firstName, lastName) {
    document.write("Assalam O Alaikum " + firstName + " " + lastName + "! Welcome to our website."+"<br><br>");
}

greetUser(firstName, lastName);

//This function takes two numbers as input and returns their sum. It is called after prompting the user for two numbers, and the result is displayed in the document.
function addNumbers(num1, num2) {
    return num1 + num2;
}

var firstNumber = Number(prompt("Enter first number to add:"));
var secondNumber = Number(prompt("Enter second number to add:"));

var result = addNumbers(firstNumber, secondNumber);

document.write("The sum of " + firstNumber + " and " + secondNumber + " is: ");
document.write("Sum: " + result+"<br><br>");

// This function takes two numbers and an operator as input, and performs the corresponding arithmetic operation based on the operator provided. It supports addition, subtraction, multiplication, and division. If an invalid operator is provided, it returns an error message.
function calculate(num1, num2, operator) {

    if (operator === "+") {
        return num1 + num2;
    }
    else if (operator === "-") {
        return num1 - num2;
    }
    else if (operator === "*") {
        return num1 * num2;
    }
    else if (operator === "/") {
        return num1 / num2;
    }
    else {
        return "Invalid operator";
    }
}

var firstNumber = Number(prompt("Enter first number to calculate:"));
var secondNumber = Number(prompt("Enter second number to calculate:"));
var operator = prompt("Enter operator (+, -, *, /):");

var result = calculate(firstNumber, secondNumber, operator);

document.write("The calculation of " + firstNumber + " " + operator + " " + secondNumber + " is: " + "<br>");
document.write("Result: " + result+"<br><br>");

//This function takes a number as input and returns its square. It is called after prompting the user for a number, and the result is displayed in the document.
function square(number) {
    return number * number;
}

var userNumber = Number(prompt("Enter a number to square:"));

var result = square(userNumber);

document.write("Square of " + userNumber + " is " + result +"<br><br>");

// This function takes a number as input and returns its factorial. It uses a for loop to multiply the numbers from the input down to 1. The result is displayed in the document after prompting the user for a number.
function factorial(number) {
    var result = 1;

    for (var i = number; i >= 1; i--) {
        result = result * i;
    }

    return result;
}

var userNumber = Number(prompt("Enter a number to find its factorial:"));

var answer = factorial(userNumber);

document.write("Factorial of " + userNumber + " is " + answer+"<br><br>");

//This function takes a starting and ending number as input and displays all the numbers in that range, inclusive. It uses a for loop to iterate through the numbers and writes each number to the document.
function counting(start, end) {

    for (var i = start; i <= end; i++) {
        document.write(i + "<br><br>");
    }

}

var startNumber = Number(prompt("Enter starting number to count from:"));
var endNumber = Number(prompt("Enter ending number to count to:"));

counting(startNumber, endNumber);

//This function calculates the hypotenuse of a right-angled triangle given the lengths of the base and perpendicular sides. It uses the Pythagorean theorem, which states that the square of the hypotenuse is equal to the sum of the squares of the other two sides. The function first calculates the squares of the base and perpendicular, then sums them and takes the square root to find the hypotenuse.
function calculateHypotenuse(base, perpendicular) {

    function calculateSquare(number) {
        return number * number;
    }

    var baseSquare = calculateSquare(base);
    var perpendicularSquare = calculateSquare(perpendicular);

    var hypotenuse = Math.sqrt(baseSquare + perpendicularSquare);

    return hypotenuse;
}

var base = Number(prompt("Enter base of the triangle:"));
var perpendicular = Number(prompt("Enter perpendicular of the triangle:"));

var result = calculateHypotenuse(base, perpendicular);

document.write("Base: " + base + "<br>");
document.write("Perpendicular: " + perpendicular + "<br>");
document.write("Hypotenuse: " + result + "<br><br>");


// This function calculates the area of a rectangle given its width and height. It takes two parameters, width and height, and returns the product of these two values, which represents the area. The function is called twice: once with direct values and once with variables, demonstrating both methods of passing arguments.
function calculateArea(width, height) {
    return width * height;
}

// Passing values directly
var area1 = calculateArea(5, 10);
document.write("Area using values: " + area1 + "<br>");

// Passing variables
var rectangleWidth = 8;
var rectangleHeight = 4;

var area2 = calculateArea(rectangleWidth, rectangleHeight);
document.write("Area using variables: " + area2 + "<br><br>");

//This function checks if a given word is a palindrome. A palindrome is a word that reads the same backward as forward. The function reverses the input word and compares it to the original. If they are the same, it confirms that the word is a palindrome; otherwise, it states that it is not.
function checkPalindrome(word) {

    var reversed = word.split("").reverse().join("");

    if (word === reversed) {
        document.write(word + " is a palindrome."+"<br><br>");
    }
    else {
        document.write(word + " is not a palindrome."+"<br><br>");
    }

}

var userWord = prompt("Enter a word to check if it's a palindrome:");
checkPalindrome(userWord);

//This function capitalizes the first letter of each word in a given sentence. It splits the sentence into individual words, capitalizes the first letter of each word, and then joins them back together into a single string. The result is displayed in the document after prompting the user for a sentence.
function capitalizeWords(sentence) {

    var words = sentence.split(" ");

    for (var i = 0; i < words.length; i++) {

        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);

    }

    return words.join(" ");
}

var userSentence = prompt("Enter a sentence to capitalize:");

var result = capitalizeWords(userSentence);

document.write(result+"<br><br>");

//This function finds the longest word in a given sentence. It splits the sentence into individual words, then iterates through them to determine which word has the greatest length. The longest word is returned and displayed in the document after prompting the user for a sentence.
function findLongestWord(sentence) {

    var words = sentence.split(" ");
    var longestWord = words[0];

    for (var i = 1; i < words.length; i++) {

        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }

    }

    return longestWord;
}

var userSentence = prompt("Enter a sentence to find the longest word:");

var result = findLongestWord(userSentence);

document.write("Longest word: " + result+"<br><br>");

//This function counts the occurrences of a specific letter in a given sentence. It iterates through each character in the sentence and increments a counter whenever it finds a match with the specified letter. The total count is returned and displayed in the document after prompting the user for both a sentence and a letter.
function countLetter(sentence, letter) {

    var count = 0;

    for (var i = 0; i < sentence.length; i++) {

        if (sentence.charAt(i) === letter) {
            count++;
        }

    }

    return count;
}

var userSentence = prompt("Enter a sentence to count a letter in:");
var userLetter = prompt("Enter a letter to count in the sentence:");

var result = countLetter(userSentence, userLetter);

document.write("The letter " + userLetter + " occurs " + result + " times."+"<br><br>");

//This function calculates the circumference and area of a circle given its radius. It uses the mathematical constant π (pi) to perform the calculations. The circumference is calculated using the formula 2 * π * radius, and the area is calculated using the formula π * radius^2. The results are displayed in the document after prompting the user for the radius of the circle.
function calcCircumference(radius) {

    var circumference = 2 * Math.PI * radius;

    document.write("Circumference: " + circumference.toFixed(2) + "<br>");
}

function calcArea(radius) {

    var area = Math.PI * radius * radius;

    document.write("Area: " + area.toFixed(2)+"<br><br>");
}

var radius = Number(prompt("Enter the radius of the circle to calculate its circumference and area:"));

calcCircumference(radius);
calcArea(radius);







