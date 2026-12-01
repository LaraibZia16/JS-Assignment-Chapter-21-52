// This function calculates the power of a number
function power(a, b) {

    var result = 1;

    for (var i = 1; i <= b; i++) {
        result = result * a;
    }

    return result;
}

var base = Number(prompt("Enter the base number:"));
var exponent = Number(prompt("Enter the power:"));

var answer = power(base, exponent);

document.write("<h2>Power Calculation</h2>");
document.write(base + " raised to the power of " + exponent + " is: " + answer + "<br><br>");

//This function checks if a year is a leap year
function checkLeapYear(year) {

    if (year % 400 === 0) {
        return "Leap Year";
    }
    else if (year % 4 === 0 && year % 100 !== 0) {
        return "Leap Year";
    }
    else {
        return "Not a Leap Year";
    }

}

var userYear = Number(prompt("Enter a year:"));

var result = checkLeapYear(userYear);

document.write("<h2>Leap Year Check</h2>");
document.write(userYear + " is " + result + "<br><br>");

// This function calculates the semi-perimeter of a triangle
function calculateSemiPerimeter(a, b, c) {
    return (a + b + c) / 2;
}

function calculateArea(a, b, c) {

    var s = calculateSemiPerimeter(a, b, c);

    var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

    return area;
}

var sideA = Number(prompt("Enter first side of the triangle to calculate its area:"));
var sideB = Number(prompt("Enter second side:"));
var sideC = Number(prompt("Enter third side:"));

var result = calculateArea(sideA, sideB, sideC);

document.write("<h2>Triangle Area Calculation</h2>");
document.write("Area of triangle: " + result.toFixed(2) + "<br><br>");

//This function calculates the average and percentage of marks obtained in three subjects
function average(marks1, marks2, marks3) {

    var avg = (marks1 + marks2 + marks3) / 3;

    return avg;
}

function percentage(marks1, marks2, marks3) {

    var totalMarks = 300;
    var obtainedMarks = marks1 + marks2 + marks3;

    var percent = (obtainedMarks / totalMarks) * 100;

    return percent;
}

function mainFunction() {

    var marks1 = Number(prompt("Enter marks of subject 1:"));
    var marks2 = Number(prompt("Enter marks of subject 2:"));
    var marks3 = Number(prompt("Enter marks of subject 3:"));

    var avg = average(marks1, marks2, marks3);
    var percent = percentage(marks1, marks2, marks3);
    
    document.write("<h2>Average and Percentage Calculation</h2>");
    document.write("Average Marks: " + avg.toFixed(2) + "<br>");
    document.write("Percentage: " + percent.toFixed(2) + "%" + "<br><br>");
}

mainFunction();

//This function finds the index of a character in a string
function myIndexOf(sentence, letter) {

    for (var i = 0; i < sentence.length; i++) {

        if (sentence.charAt(i) === letter) {
            return i;
        }

    }

    return -1;
}

var userSentence = prompt("Enter a sentence:");
var userLetter = prompt("Enter a character:");

var result = myIndexOf(userSentence, userLetter);

document.write("<h2>Character Index Calculation</h2>");
document.write("In " + userSentence + " Index of " + userLetter + " : " + result + "<br><br>");

// This function removes vowels from a string
function removeVowels(sentence) {

    var result = "";

    for (var i = 0; i < sentence.length; i++) {

        var character = sentence.charAt(i).toLowerCase();

        if (
            character !== "a" &&
            character !== "e" &&
            character !== "i" &&
            character !== "o" &&
            character !== "u"
        ) {
            result = result + sentence.charAt(i);
        }

    }

    return result;
}

var userSentence = prompt("Enter a sentence (maximum 25 characters):");

if (userSentence.length <= 25) {

    document.write("<h2>Vowel Removal</h2>");
    document.write(removeVowels(userSentence));

}
else {

    document.write("<h2>Vowel Removal</h2>");
    document.write("Please enter a sentence of maximum 25 characters. You entered " + userSentence.length + " characters." + "<br><br>");

}

// This function counts the occurrences of two vowels together in a string
function countVowels(sentence) {

    var count = 0;

    for (var i = 0; i < sentence.length - 1; i++) {

        var pair = sentence.charAt(i).toLowerCase() +
                   sentence.charAt(i + 1).toLowerCase();

        switch (pair) {

            case "aa":
            case "ae":
            case "ai":
            case "ao":
            case "au":

            case "ea":
            case "ee":
            case "ei":
            case "eo":
            case "eu":

            case "ia":
            case "ie":
            case "ii":
            case "io":
            case "iu":

            case "oa":
            case "oe":
            case "oi":
            case "oo":
            case "ou":

            case "ua":
            case "ue":
            case "ui":
            case "uo":
            case "uu":

                count++;
                break;
        }
    }

    return count;
}

var text = "Pleases read this application and give me gratuity";

var result = countVowels(text);

document.write("<h2>Occurrences of Two Vowels Together</h2>");
document.write("Occurrences of two vowels together: " + result + "<br><br>");

//This function converts distance from kilometers to meters, feet, inches, and centimeters
function toMeters(km) {
    return km * 1000;
}

function toFeet(km) {
    return km * 3280.84;
}

function toInches(km) {
    return km * 39370.1;
}

function toCentimeters(km) {
    return km * 100000;
}

var kilometers = Number(prompt("Enter distance in kilometers:"));

document.write("<h2>Distance Conversion</h2>");
document.write("Meters: " + toMeters(kilometers) + "<br>");
document.write("Feet: " + toFeet(kilometers).toFixed(2) + "<br>");
document.write("Inches: " + toInches(kilometers).toFixed(2) + "<br>");
document.write("Centimeters: " + toCentimeters(kilometers) + "<br><br>");

//This function calculates overtime pay based on hours worked
function calculateOvertime(hours) {

    var overtimePay = 0;

    if (hours > 40) {

        var overtimeHours = hours - 40;

        overtimePay = overtimeHours * 12;

    }

    return overtimePay;
}

var hoursWorked = Number(prompt("Enter total hours worked:"));

var result = calculateOvertime(hoursWorked);

document.write("<h2>Overtime Pay Calculation</h2>");
document.write("Overtime Pay: Rs. " + result);

//This function calculates the number of notes for a given amount
function calculateNotes(amount) {

    var hundredNotes = Math.floor(amount / 100);
    amount = amount % 100;

    var fiftyNotes = Math.floor(amount / 50);
    amount = amount % 50;

    var tenNotes = Math.floor(amount / 10);

    document.write("<h2>Currency Notes Calculation</h2>");
    document.write("100 Rs notes: " + hundredNotes + "<br>");
    document.write("50 Rs notes: " + fiftyNotes + "<br>");
    document.write("10 Rs notes: " + tenNotes);
}

var amount = Number(prompt("Enter amount in hundreds:"));

calculateNotes(amount);




