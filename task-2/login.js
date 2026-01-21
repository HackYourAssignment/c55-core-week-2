// Do not change the line below
import { errorMessage, successMessage } from './app.js';

let incorrectAttempts = 0;
let isblocked = false;

function onLogin(username, password) {

  if (isblocked) {
      errorMessage("Login blocked: Too many incorrect attempts");
    return; // Exit early if login is blocked
   }


  if (username === "admin" && password === "Hack1234") {
    successMessage("Logged in successfully");
    incorrectAttempts = 0;

  } else if (username === "user" && password === "7654321") {
    successMessage("Logged in successfully");
    incorrectAttempts = 0;
    
  } else {
    incorrectAttempts++;
    errorMessage("Incorrect credentials" + " failed attempt: " + incorrectAttempts);
    
  }
  
  if (incorrectAttempts >= 4) {
      isblocked = true; // the login is now blocked
      errorMessage("Login blocked: Too many incorrect attempts");
      
      
    }
 
  }
  

// Do not change the line below
export { onLogin };
