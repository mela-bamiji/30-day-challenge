// Step 19: Create a hobbies array and read from it 
const hobbies = ["reading", "watching movies", "coding", "music", "cooking"];

console.log("First hobby:", hobbies[0]);
console.log("Number of hobbies:", hobbies.length);

// Step 20: Modify the array with push(), pop() and index assignment
hobbies.push("swimming");
console.log("After push:", hobbies);

hobbies.pop();
console.log("After pop:", hobbies);

hobbies[1] = "playing chess";   // change index[1] from "watching movies" to "chess"
console.log("After changing index 1:", hobbies);


// Step 21: print numbers 1 to 10 with a for loop
// start the counter, i, at 1, keep running while i <= 10
// add 1 to each pass with i++
console.log("--- Numbers 1 to 10 ---");
for (let i = 1; i <= 10; i++) {
    console.log(i)
}

// Step 22: Print a times table from 1 to 12
// (pick a base number e.g. 7 and multiply it by i on each turn of the loop)
const baseNumber = 7;
console.log(`--- ${baseNumber} Times Table ---`);
for (let i = 1; i <= 12; i++) {
    console.log(`${baseNumber} x ${i} = ${baseNumber * i}`);
}

// Step 23: Print every hobby with 'for...of'
console.log("--- My Hobbies ---");
for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}

// Step 24: Count down from 5 to 1 with a while loop
// (Always decrease 'countdown' inside the loop body so the countdown)
// (eventually turns false and the loop stops)
console.log("--- Countdown ---");
let countdown = 5;
while (countdown > 0) {
    console.log(countdown);
    countdown--;
}
console.log("Go!");

// Step 25: Add up an array of numbers
const numbers = [10, 25, 15, 30, 20];
let total = 0;

for (const num of numbers) {
    total += num;
}
console.log("Total:", total);
