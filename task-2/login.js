// Do not change the line below
import { errorMessage, successMessage } from './app.js';

let incorrectAttempts = 0;

function onLogin(username, password) {
  // Write your code here.
  // Use the variables 'username' and 'password' to access the input values
  // Use incorrectAttempts to track the number of failed attempts
  let correctUsername1 = 'admin';
  let correctPassword1 = 'Hack1234';
  let correctUsername2 = 'user';
  let correctPassword2 = '7654321';
  let maxAttempts = 3;
  
  if (incorrectAttempts > maxAttempts) {
    errorMessage('Login blocked: too many incorrect attempts.');
    return;
  }
  if (
    (username === correctUsername1 && password === correctPassword1) ||
    (username === correctUsername2 && password === correctPassword2)
  ) {
    successMessage('Logged in successfully!');
    incorrectAttempts = 0; // Reset on successful login
  } else {
    incorrectAttempts++;
    if (incorrectAttempts > maxAttempts) {
      errorMessage('Login blocked: too many incorrect attempts.');
    } else {
      errorMessage('Incorrect credentials.');
    }
  }
}

// Do not change the line below
export { onLogin };
