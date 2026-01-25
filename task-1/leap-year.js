import promptSync from 'prompt-sync';
const prompt = promptSync();


// Write your code here
// Guidance:
const input = prompt("Enter a year: ");
const year = Number(input);

if (Number.isNaN(year) || year < 1 || year > 9999) {
     console.log("Invalid year!");
} else {
    const isLeap = 
    ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0));
 
    if (isLeap) {
        console.log("Yes " + year + " is a leap year.");
    } else {
        console.log("No " + year + " is not a leap year.");
    }
}
