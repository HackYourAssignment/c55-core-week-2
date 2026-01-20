import promptSync from 'prompt-sync';
const prompt = promptSync();
let year = prompt('Enter a year: ');
year = Number(year);

if (isNaN(year)) {
    console.log('Invalid input. Please enter a number');
    process.exit();
}
if (year <= 0 || year > 9999) {
    console.log('Invalid year!');
    process.exit();
}

if (year / 100 === Math.floor(year / 100) && year / 400 === Math.floor(year / 400)) {
    console.log('Yes ' + year + ' is a leap year');
} else if (year / 100 === Math.floor(year / 100)) {
    console.log('No ' + year + ' is not a leap year');
} else if (year / 4 === Math.floor(year / 4)) {
    console.log('Yes ' + year + ' is a leap year');
}
else {
    console.log('No ' + year + ' is not a leap year');
}
