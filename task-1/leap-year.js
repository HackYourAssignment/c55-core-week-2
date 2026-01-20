import promptSync from 'prompt-sync';
const prompt = promptSync();


// Write your code here
// Guidance:
// Step 1: prompt the user to enter a year
// Step 2: convert the user input to a number so we can perform calculations
// Step 3: Implement the logic


const year = Number(prompt('Enter to check the year: '));


if (isNaN(year) || year > 9999 || year < 1) {
    console.log("Invalid year!");
} else if ((year % 400) === 0) {
    console.log(`Yes, ${year} is a leap year`);
} else if ((year % 100) === 0) {
    console.log(`No, ${year} is not a leap year`);
} else if ((year % 4) === 0) {
    console.log(`Yes, ${year} is a leap year`);
}
else {
  console.log(`No, ${year} is not a leap year`);
}


