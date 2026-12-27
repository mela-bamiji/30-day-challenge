// basic arithmetic operations
let count = 10;
console.log("Add:", count + 5);
console.log("Subtract:", count - 3);
console.log("Multiply:", count * 4)
console.log("Divide:", count / 2);
console.log("Remainder:", count % 3);


// arithmetic shorthand
count += 5;     // same as: count = count + 5 (now 15)
count++;        // same as: count = count + 1 (now 16)
console.log("Updated count:", count);

// comparison operators
console.log(10 > 5);        // true
console.log(10 < 5);        // false
console.log(18 >= 18);      // true
console.log(17 <= 18);      // true
console.log(5 === 5);       // true
console.log(5 === "5");     // true
console.log(5 !== "5");     // true

// voting checker
const ageInput = prompt("Enter your age:");
const age = Number(ageInput);

if (ageInput === null || ageInput.trim() == "" || Number.isNaN(age) || age < 0) {
    console.log("Please enter a valid age.");
} else if (age >= 18) {
    console.log("You can vote.");
} else {
    console.log("You are too young to vote.");
}

// grading program
const scoreInput = prompt("Enter your score (0 - 100)");
const score = Number(scoreInput);

if (scoreInput === null || scoreInput.trim() === "" || Number.isNaN(score) || score < 0 || score > 100) {
    console.log("Please enter a valid score between 0 and 100");
} else if (score >= 70) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else if (score >=50) {
    console.log("Grade C");
} else if (score >= 45) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}

// logical operators -- && (AND) check
const username = prompt("Enter username:");
const password = prompt("Enter password:");

if (username === "admin" && password === "1234") {
    console.log("Login successful.");
} else {
    console.log("Invalid username or password");
}

// logical operators -- || (OR) check
const dayInput = prompt("Enter a day of the week.");
const day = dayInput ? dayInput.trim().toLocaleLowerCase() : "";

if (day === "saturday" || day === "sunday") {
    console.log("It's a weekend!");
} else {
    console.log("It's a weekday");
}

// logical operators -- (NOT) flipping a boolean
const isLoggedIn = false;
console.log("Original:", isLoggedIn);
console.log("Flipped:", !isLoggedIn);

