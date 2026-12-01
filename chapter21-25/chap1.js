// This program greets the user by their full name
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello, " + fullName + "! Welcome to our website.");


// This program finds the length of user's favorite mobile phone model

var mobileModel = prompt("Enter your favorite mobile phone model:");

var modelLength = mobileModel.length;

document.write("My favorite phone is: " + mobileModel + "<br>");
document.write("Length of string: " + modelLength + "<br><br>");

// This program finds the index of the letter 'n' in the word "Pakistani"
var word = "Pakistani";
var index = word.indexOf("n");

document.write("String: " + word + "<br>");
document.write("Index of 'n': " + index + "<br><br>");


// This program finds the last index of letter "l"

var word = "Hello World";

var index = word.lastIndexOf("l");

document.write("String: " + word + "<br>");
document.write("Last index of 'l': " + index + "<br><br>");


// This program finds the character at 3rd index

var word = "Pakistani";

var character = word.charAt(3);

document.write("String: " + word + "<br>");
document.write("Character at index 3: " + character + "<br><br>");

var firstName = "Laraib";
var lastName = "Zia";

var fullName = firstName.concat(" ", lastName);

document.write(fullName + "<br><br>");

// This program replaces "Hyder" with "Islam" in the string "Hyderabad"

var city = "Hyderabad";

var newCity = city.replace("Hyder", "Islam");

document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");

// This program replaces all occurrences of "and" with "&" in a given string

var message = "Ali and Sami are best friends. They play cricket and football together.";

var newMessage = message.replace(/and/g, "&");

document.write(newMessage);

// This program converts a string to a number and displays the type of both

var value = "472";

var number = Number(value);

document.write("Value: " + value + "<br>");
document.write("Type: " + typeof value + "<br><br>");

document.write("Value: " + number + "<br>");
document.write("Type: " + typeof number + "<br><br>");

// This program converts a string to uppercase

var userInput = prompt("Enter your name:");

var upperCase = userInput.toUpperCase();

document.write("Original Input: " + userInput + "<br>");
document.write("Uppercase: " + upperCase + "<br><br>");

// This program converts a string to title case

var userInput = prompt("Enter a sentence:");

var words = userInput.toLowerCase().split(" ");

var titleCase = "";

for (var i = 0; i < words.length; i++) {
    titleCase += words[i].charAt(0).toUpperCase() + words[i].slice(1) + " ";
}

document.write("Original: " + userInput + "<br>");
document.write("Title Case: " + titleCase + "<br><br>");

// This program removes the decimal point from a number and displays the result

var num = 35.36;

var str = num.toString();

var result = str.replace(".", "");

document.write("Number: " + num + "<br>");
document.write("Result: " + result + "<br><br>");

// This program checks if a username contains any special characters

var username = prompt("Enter your username:");

var isValid = true;

for (var i = 0; i < username.length; i++) {
    var code = username.charCodeAt(i);

    if (code === 64 || code === 46 || code === 44 || code === 33) {
        isValid = false;
        break;
    }
}

if (isValid) {
    alert("Username is valid: " + username);
} else {
    alert("Please enter a valid username without @, ., , or !");
}

// This program checks if an item is available in the bakery

var items = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput = prompt("Welcome to ABC Bakery! What do you want to order?");

var searchItem = userInput.toLowerCase();

var index = items.indexOf(searchItem);

if (index !== -1) {
    alert(searchItem + " is available at index " + index + " in our bakery.");
} else {
    alert("Sorry, " + searchItem + " is not available in our bakery.");
}

// This program checks if a password meets certain criteria

var password = prompt("Enter your password:");

var hasAlphabet = false;
var hasNumber = false;
var isValid = true;

// Check minimum length
if (password.length < 6) {
    isValid = false;
}

// Check first character
var firstCode = password.charCodeAt(0);

if (firstCode >= 48 && firstCode <= 57) {
    isValid = false;
}

// Check all characters
for (var i = 0; i < password.length; i++) {
    var code = password.charCodeAt(i);

    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
        hasAlphabet = true;
    }

    if (code >= 48 && code <= 57) {
        hasNumber = true;
    }
}

// Final validation
if (hasAlphabet && hasNumber && isValid) {
    alert("Valid password!");
} else {
    alert("Invalid password! Password must contain alphabets and numbers, start with a letter, and have at least 6 characters.");
}

// This program splits a university name into an array of words and displays each word on a new line

var university = "University of Karachi";

var universityArray = university.split(" ");

document.write("String: " + university + "<br><br>");

for (var i = 0; i < universityArray.length; i++) {
    document.write(universityArray[i] + "<br><br>");
}

// This program finds the last character of a user input string

var userInput = prompt("Enter a word or sentence:");

var lastCharacter = userInput.charAt(userInput.length - 1);

document.write("Your input: " + userInput + "<br>");
document.write("Last character: " + lastCharacter + "<br><br>");

// This program counts the occurrences of the word "the" in a given string

var text = "The quick brown fox jumps over the lazy dog";

var words = text.toLowerCase().split("the");

var count = words.length - 1;

document.write("Text: " + text + "<br>");
document.write("Occurrences of 'the': " + count + "<br><br>");





