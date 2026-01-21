import promptSync from 'prompt-sync';
const prompt = promptSync();


let year = prompt("Enter a year: ");
year = Number(year);

if (Number.isNaN(year) || year <= 1 || year >= 9999) { // cheking for valid year input
    console.log("Invalid year!");
} 
else if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log(" yes, "+ year + " is a leap year.");

}else if (year % 4 !== 0 || year % 100 === 0) { // added this to know what considered not a leap year
    console.log(" no, "+ year + " is not a leap year.");    
}

