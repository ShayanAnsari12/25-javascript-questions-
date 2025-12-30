// ==========================
// Question 1:
// Create three variables and log them in one statement
// ==========================
let productName = "Laptop";
let price = 999.99;
let inStock = true;

console.log(productName, price, inStock);


// ==========================
// Question 2:
// Calculate remainder, square, increment, decrement
// ==========================
console.log(27 % 4);       
console.log(12 ** 2);       
let num1 = 8;
num1++;
console.log(num1);

let num2 = 15;
num2 -= 2;
console.log(num2);


// ==========================
// Question 3:
// Proper case full name and length
// ==========================
let firstName = "alex";
let lastName = "SMITH";

let fullName = firstName + " " + lastName;
let properName =
  fullName.charAt(0).toUpperCase() +
  fullName.slice(1).toLowerCase();

console.log(properName);
console.log(properName.length);


// ==========================
// Question 4:
// Temperature check using if-else
// ==========================
let temperature = 25;

if (temperature > 30) {
  console.log("Hot day");
} else if (temperature >= 20 && temperature <= 30) {
  console.log("Pleasant day");
} else {
  console.log("Cold day");
}


// ==========================
// Question 5:
// Comparison operations
// ==========================
console.log(15 === "15");
console.log(20 > 15 && 20 < 25);
console.log(10 !== 10 || 5 > 3);


// ==========================
// Question 6:
// Array operations
// ==========================
let colors = ["red", "green", "blue"];

colors.push("yellow");
colors.shift();
colors.splice(1, 0, "purple");

console.log(colors);
console.log(colors.length);


// ==========================
// Question 7:
// Splice operations understanding
// ==========================
let fruits = ["apple", "banana", "cherry", "date", "elderberry"];

fruits.splice(2, 1);
fruits.splice(2, 1, "dragonfruit");

let middleFruits = fruits.splice(1, 3);
console.log(middleFruits);


// ==========================
// Question 8:
// For loop with continue, break and sum
// ==========================
let sum = 0;

for (let i = 1; i <= 10; i++) {
  if (i === 5) continue;
  if (i === 8) break;

  console.log(i);
  sum += i;
}

console.log("Sum:", sum);


// ==========================
// Question 9:
// Star pattern using nested loops
// ==========================
for (let i = 1; i <= 5; i++) {
  let stars = "";
  for (let j = 1; j <= i; j++) {
    stars += "*";
  }
  console.log(stars);
}


// ==========================
// Question 10:
// String methods
// ==========================
let text = "The quick brown fox jumps over the lazy dog";

console.log(text.indexOf("fox"));
console.log(text.slice(10, 19));
console.log(text.includes("dog"));
console.log(text.charAt(10));


// ==========================
// Question 11:
// Replace string values
// ==========================
let sentence = "I love JavaScript and JavaScript is awesome";

console.log(sentence.replace("JavaScript", "coding"));
console.log(sentence.replaceAll("JavaScript", "JS"));
console.log(sentence.replace("awesome", "AWESOME"));


// ==========================
// Question 12:
// Number formatting
// ==========================
let num = 123.456789;

console.log(num.toFixed(2));
console.log(Math.round(num));
console.log(Math.floor(num));
console.log(Math.ceil(num));
console.log(num.toFixed(4));


// ==========================
// Question 13:
// Random numbers
// ==========================
console.log(Math.floor(Math.random() * 100) + 1);
console.log(Math.random().toFixed(3));
console.log(Math.floor(Math.random() * (75 - 50 + 1)) + 50);


// ==========================
// Question 14:
// Type conversions
// ==========================
console.log(Number("123"));
console.log(parseFloat("45.67"));
console.log(String(789));
console.log(typeof Boolean("true"));


// ==========================
// Question 15:
// Date object usage
// ==========================
let currentDate = new Date();

console.log(currentDate.getFullYear());
console.log(currentDate.getMonth());
console.log(currentDate.getDate());
console.log(currentDate.getHours());

let formattedDate =
  currentDate.getFullYear() + "-" +
  (currentDate.getMonth() + 1) + "-" +
  currentDate.getDate();

console.log(formattedDate);

let christmas = new Date(2024, 11, 25);
console.log(christmas);


// ==========================
// Question 16:
// Calculator function
// ==========================
function calculate(a, b, operator) {
  if (operator === "/" && b === 0) {
    return "Error: Division by zero";
  }

  if (operator === "+") return a + b;
  if (operator === "-") return a - b;
  if (operator === "*") return a * b;
  if (operator === "/") return a / b;
}

console.log(calculate(10, 2, "/"));


// ==========================
// Question 17:
// Global vs local variable
// ==========================
let globalCounter = 0;

function incrementCounter() {
  let globalCounter = 0;
  globalCounter++;
  console.log("Local:", globalCounter);
}

incrementCounter();
incrementCounter();
globalCounter++;
globalCounter++;
console.log("Global:", globalCounter);


// ==========================
// Question 18:
// Switch case for days
// ==========================
let dayNumber = 2;
let dayName;

switch (dayNumber) {
  case 0: dayName = "Sunday"; break;
  case 1: dayName = "Monday"; break;
  case 2: dayName = "Tuesday"; break;
  case 3: dayName = "Wednesday"; break;
  case 4: dayName = "Thursday"; break;
  case 5: dayName = "Friday"; break;
  case 6: dayName = "Saturday"; break;
  default: dayName = "Invalid day";
}

console.log(dayName);


// ==========================
// Question 19:
// While loop & factorial
// ==========================
let count = 10;

while (count >= 1) {
  console.log(count);
  count--;
}

console.log("Blast off!");

let fact = 1;
let n = 5;

while (n > 0) {
  fact *= n;
  n--;
}

console.log("Factorial:", fact);


// ==========================
// Question 20:
// Do while password simulation
// ==========================
let enteredPassword = "";
let attempts = 0;

do {
  attempts++;
  enteredPassword = "secret123";
} while (enteredPassword !== "secret123" && attempts < 5);

console.log("Attempts:", attempts);


// ==========================
// Question 21:
// Array calculations
// ==========================
let numbers = [12, 45, 78, 23, 56, 89, 34];

let max = numbers[0];
let total = 0;
let above50 = [];
let reversed = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > max) max = numbers[i];
  total += numbers[i];
  if (numbers[i] > 50) above50.push(numbers[i]);
}

for (let i = numbers.length - 1; i >= 0; i--) {
  reversed.push(numbers[i]);
}

console.log(max);
console.log(total / numbers.length);
console.log(above50);
console.log(reversed);


// ==========================
// Question 22:
// DOM interaction
// ==========================
function handleClick() {
  let input = document.getElementById("username");
  let greeting = document.getElementById("greeting");

  if (input.value === "") {
    alert("Please enter your name");
  } else {
    greeting.innerText = "Welcome, " + input.value + "!";
    input.value = "";
  }
}


// ==========================
// Question 23:
// Form validation
// ==========================
function validateForm(email, password) {
  if (!email.includes("@")) {
    return "Invalid email";
  }
  if (password.length < 8) {
    return "Password too short";
  }
  return true;
}

console.log(validateForm("test@gmail.com", "password123"));
console.log(validateForm("testgmail.com", "pass"));


// ==========================
// Question 24:
// Temperature converter
// ==========================
function convertTemperature(temp, unit) {
  if (unit === "C") {
    return ((temp * 9 / 5) + 32).toFixed(1);
  } else {
    return ((temp - 32) * 5 / 9).toFixed(1);
  }
}

console.log(convertTemperature(30, "C"));
console.log(convertTemperature(86, "F"));


// ==========================
// Question 25:
// Shopping cart system
// ==========================
let cart = [];

function addItem(name, price) {
  cart.push({ name: name, price: price });
}

function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
}

function calculateTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }
  return total;
}

function applyDiscount(percent) {
  return calculateTotal() - (calculateTotal() * percent / 100);
}

function listItems() {
  let names = [];
  for (let i = 0; i < cart.length; i++) {
    names.push(cart[i].name);
  }
  return names;
}

addItem("Book", 500);
addItem("Pen", 100);
console.log(listItems());
console.log(calculateTotal());
console.log(applyDiscount(10));
