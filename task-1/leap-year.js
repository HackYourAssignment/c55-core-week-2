import promptSync from 'prompt-sync';
const prompt = promptSync();


// Write your code here
// Guidance:
// Step 1: prompt the user to enter a year
// Step 2: convert the user input to a number so we can perform calculations
// Step 3: Implement the logic

const year = prompt("Enter a year: ");

const yr = parseInt(year);

const isLeapYear = (y) => {
    if (y >= 1 && y <= 9999) {
        return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
    }
    return null; 
};


const result = isLeapYear(yr);
    if (result== null) console.log("Invalid year.");
    else if (result) {
        console.log(`${yr} is a leap year.`);
    } else {
        console.log(`${yr} is not a leap year.`);
    }