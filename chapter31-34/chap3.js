// This code creates a new Date object representing the current date and time, and then writes it to the document.
var rightNow = new Date();

document.write("<h2>Current Date and Time</h2>");
document.write(rightNow + "<br>");

// This code creates a new Date object representing the current date and time, and then writes the current month to the document.
var date = new Date();

var months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

var currentMonth = months[date.getMonth()];

alert("Current Month: " + currentMonth);
document.write("<h2>Current Month</h2>");
document.write("Current Month: " + currentMonth + "<br>");

// This code creates a new Date object representing the current date and time, and then writes the current day of the week to the document.

var date = new Date();

var days = [
    "Sunday", "Monday", "Tuesday",
    "Wednesday", "Thursday", "Friday", "Saturday"
];

var currentDay = days[date.getDay()];

var shortDay = currentDay.slice(0, 3);

alert("Today is: " + shortDay);

// This code creates a new Date object representing the current date and time, and then checks if the current day is Saturday or Sunday. If it is, it displays an alert saying "It's Fun day"; otherwise, it displays an alert saying "Today is not Fun day".

var date = new Date();

var today = date.getDay();

if (today === 0 || today === 6) {
    alert("It's Fun day");
} else {
    alert("Today is not Fun day");
}


// This code creates a new Date object representing the current date and time, and then checks if the current date is less than 16. If it is, it displays an alert saying "First fifteen days of the month"; otherwise, it displays an alert saying "Last days of the month".
var date = new Date();

var currentDate = date.getDate();

if (currentDate < 16) {
    alert("First fifteen days of the month");
} else {
    alert("Last days of the month");
}

// This code creates a new Date object representing the current date and time, and then calculates the number of minutes that have passed since January 1, 1970. It then writes the current date and the number of minutes to the document.
var date = new Date();

minutes = date.getTime() / (1000 * 60);

document.write("<br>" + "Current Date: " + date + "<br>");
document.write("Minutes since January 1, 1970: " + minutes + "<br>");

// This code creates a new Date object representing the current date and time, and then checks if the current hour is less than 12. If it is, it displays an alert saying "It's AM"; otherwise, it displays an alert saying "It's PM".

var date = new Date();

var currentHour = date.getHours();

if (currentHour < 12) {
    alert("It's AM");
} else {
    alert("It's PM");
}

// This code creates a new Date object representing the current date and time, and then creates another Date object representing December 31, 2020. It then writes the later date to the document.
var laterDate = new Date(2020, 11, 31);

document.write("<h2>Later Date</h2>");
document.write("Later Date: " + laterDate + "<br> <br>");

// This code creates a new Date object representing June 18, 2015, and then calculates the number of days that have passed since that date. It then displays the number of days in an alert.

var ramadanDate = new Date("June 18, 2015");

var currentDate = new Date();

var difference = currentDate.getTime() - ramadanDate.getTime();

var daysPassed = Math.floor(difference / (1000 * 60 * 60 * 24));

alert("Days passed since June 18, 2015: " + daysPassed);

// This code creates a new Date object representing December 5, 2015, and another Date object representing January 1, 2015. It then calculates the number of seconds that have passed between these two dates and writes the result to the document.
var referenceDate = new Date("December 5, 2015");

var beginningOf2015 = new Date("January 1, 2015");

var difference = referenceDate.getTime() - beginningOf2015.getTime();

var secondsElapsed = difference / 1000;

document.write("Reference Date: " + referenceDate + "<br>");
document.write("Beginning of 2015: " + beginningOf2015 + "<br>");
document.write("Seconds elapsed: " + secondsElapsed + "<br> <br>");

// This code creates a new Date object representing the current date and time, and then creates another Date object representing one hour ago. It then writes both dates to the document.
var currentDate = new Date();

document.write("Current Date: " + currentDate + "<br><br>");

var currentHour = currentDate.getHours();

currentDate.setHours(currentHour + 1);

document.write("Updated Date (One Hour Ahead): " + currentDate + "<br>");

// This code creates a new Date object representing the current date and time, and then creates another Date object representing 100 years back. It then writes the date 100 years back to the document.
var currentDate = new Date();

currentDate.setFullYear(currentDate.getFullYear() - 100);

document.write("<h2>Date 100 Years Back</h2>");
document.write("Date 100 years back: " + currentDate + "<br> <br>");

// This code takes the user's age input and calculates their birth year based on the current year. It then displays the user's age and birth year in the document.
var age = Number(prompt("Enter your age:"));

var currentYear = new Date().getFullYear();

var birthYear = currentYear - age;
document.write("<h2>Your Age and Birth Year</h2>");
document.write("Your age is: " + age + "<br>");
document.write("Your birth year is: " + birthYear + "<br> <br>");

// This code generates a K-Electric bill for a customer, including the customer's name, the current month, the number of units consumed, the charges per unit, the net amount payable within the due date, the late payment surcharge, and the gross amount payable after the due date. It then displays this information in the document.
var customerName = "ABC Customer";
var units = 410;
var chargesPerUnit = 16;
var lateSurcharge = 350;

var date = new Date();

var months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

var currentMonth = months[date.getMonth()];

var netAmount = units * chargesPerUnit;

var grossAmount = netAmount + lateSurcharge;

document.write("<h2>K-Electric Bill</h2>");

document.write("Customer Name: " + customerName + "<br>");
document.write("Month: " + currentMonth + "<br>");
document.write("Number of Units: " + units + "<br>");
document.write("Charges per Unit: " + chargesPerUnit.toFixed(2) + "<br>");

document.write("Net Amount Payable (Within Due Date): Rs. " + netAmount.toFixed(2) + "<br>");

document.write("Late Payment Surcharge: Rs. " + lateSurcharge.toFixed(2) + "<br>");

document.write("Gross Amount Payable (After Due Date): Rs. " + grossAmount.toFixed(2) + "<br><br>");

