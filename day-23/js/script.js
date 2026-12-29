// Step 28 & 33: Write a `greet(name)` function with a default parameter
function greet(name = "friend") {
    return `Hello, ${name}!`;
}

// call function
console.log(greet("Mela"));
console.log(greet("Samuel"));
console.log(greet());

// Step 29 and 32: Write a `add(a, b)` function that uses `return` to give back the sum.
// store the result in a variable and print it. 
// function add(a, b) {
//     return a + b;
// }

// Step 32: Rewrite `add(a,b)` as an arrow function
const add = (a, b) => a + b;
console.log("Arrow sum:", add(4, 6));

const sum = add(4, 6);
console.log("Sum:", sum);  // results in 10.

// Step 30: Write a discount calculator, `calculateDiscount(price, percent) that
// returns the discounted price
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}
const discountedPrice = calculateDiscount(5000, 10);
console.log("Discounted price:", discountedPrice);

// Step 31: Write `isAdult(age) function and use it in an `if` statement
const isAdult = (age) => age >= 18;
console.log("Is 17 an adult?", isAdult(17));

const userAge = 20;
if (isAdult(userAge)) {
    console.log("Access Granted.");
} else {
    console.log("Access denied");
}

// Step 34: Test function scope - variables declared inside a function
// only exist while that funtion runs. This is called local or function scope
function showSecret() {
    const secretMessage = "Only visible inside showSecret";
    console.log(secretMessage);
}

showSecret();
// Uncomment the line below to see the ReferenceError in the Console:
// console.log(secretMessage);
