import { errorMessage, successMessage } from './app.js';

let incorrectAttempts = 0;

function onLogin(username, password) {
  if (incorrectAttempts > 3) {
      errorMessage('Login blocked: too many incorrect attempts');
      return;
  }
  if ((username === 'admin' && password === 'Hack1234') || (username === 'user' && password === '7654321')) {
    successMessage('Logged in successfully');
    incorrectAttempts = 0;
    
  }
    else {
      errorMessage('Incorrect credentials');
      incorrectAttempts ++;
    if (incorrectAttempts > 3) {
      errorMessage('Login blocked: too many incorrect attempts');
      return;
    }
  }
}
export { onLogin };
