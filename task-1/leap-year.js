import promptSync from 'prompt-sync';
const prompt = promptSync();


console.log('Leap Year Check program!');

const year = parseInt(prompt('Enter a year: '));

if ( isNaN(year) || (year > 9999) || (year < 1)) {
    console.log('Invalid year!');
} else {

    if ( (Number.isInteger(year/400) === true) || ( (Number.isInteger(year/4) === true) && (Number.isInteger(year/100) === false) ) ) {
        console.log('Yes, ' + year + ' is a leap year');
    } else {
        console.log('No, ' + year + ' is not a leap year');
    }

}