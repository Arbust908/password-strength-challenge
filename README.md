# Password Strength Validator Challenge

This is my coding challenge recreation I did for CookUnity. The goal of this challenge is to create a password strength validator component in React that provides real-time feedback to users as they create their passwords.

## Requirements

Make the password input controlled with React state.
Implement a button to toggle between showing and hiding the password.
Update the Password Strength as the password changes, without needing to submit a form.
Validate the following conditions:
 - Minimum of 8 characters
 - Contains at least one lowercase letter 
 - Contains at least one uppercase letter 
 - Contains at least one number 
 - Contains at least one special character

When validations are 2 or fewer, display "Weak Password" in red.
When validations are 3 or 4, display "Moderate Password" in orange.
When all validations are met, display "Strong Password" in green.

The toggle button should say "Show Password" when the password is hidden and "Hide Password" when the password is visible.
The clear password button should reset the input and the password strength message to the initial state.

## Tests

- First render should have an empty password input and the "Weak Password" message displayed with red color
- First render should have the toggle button text as "Show Password" and the password hidden
- When the toggle button is clicked, it should change the button text to "Hide Password" and show the password
- When the toggle button is clicked again, it should change the button text back to "Show Password" and hide the password
- When criteria changes as the user types, it should update the password strength message and color accordingly
- When the clear button is clicked, it should reset the password input and the strength message to the initial state

## Getting Started

``` bash
bun install
# npm install or yarn install

bun run dev
# npm run dev or yarn dev

bun run test
# npm run test or yarn test
```

You'll see the tests failing. Your task is to implement your solution on `src/PasswordStrength.tsx` and `src/PasswordChecker.ts` to make all the tests pass.