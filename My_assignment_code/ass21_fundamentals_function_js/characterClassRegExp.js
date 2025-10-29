//  Write a JavaScript program that demonstrates the use of character classes in regular expressions. 
// Create a function that searches for specific character classes in a given string and returns the matches.
//  Test the function with patterns for digits, uppercase letters, lowercase letters, and special characters.



// Here’s a JavaScript program that demonstrates the use of character classes in regular expressions. 
// It includes a function that searches for specific types of characters in a string — 
// digits, uppercase letters, lowercase letters, and special characters — and returns the matched results.


function searchCharacterClasses(input) {
  // Define regular expressions for different character classes
  const digitPattern = /\d/g;              // Digits (0-9)
  const uppercasePattern = /[A-Z]/g;       // Uppercase letters
  const lowercasePattern = /[a-z]/g;       // Lowercase letters
  const specialCharPattern = /[^A-Za-z0-9]/g; // Special characters (not letters or digits)

  // Match patterns in the input string
  const digits = input.match(digitPattern) || [];
  const uppercaseLetters = input.match(uppercasePattern) || [];
  const lowercaseLetters = input.match(lowercasePattern) || [];
  const specialCharacters = input.match(specialCharPattern) || [];

  // Return an object containing matches
  return {
    digits,
    uppercaseLetters,
    lowercaseLetters,
    specialCharacters
  };
}

// 🔍 Test the function
const testString = "Hello123! Welcome_to@2025";

const result = searchCharacterClasses(testString);

// Display results
console.log("Input String:", testString);
console.log("Digits:", result.digits);
console.log("Uppercase Letters:", result.uppercaseLetters);
console.log("Lowercase Letters:", result.lowercaseLetters);
console.log("Special Characters:", result.specialCharacters);



// 📌 Output Example (for Hello123! Welcome_to@2025):
// Input String: Hello123! Welcome_to@2025
// Digits: [ '1', '2', '3', '2', '0', '2', '5' ]
// Uppercase Letters: [ 'H', 'W' ]
// Lowercase Letters: [ 'e', 'l', 'l', 'o', 'e', 'l', 'c', 'o', 'm', 'e', 't', 'o' ]
// Special Characters: [ '!', '_', '@' ]



// 🧠 Character Class Explanation:
// \d → Digit character ([0-9])

// [A-Z] → Uppercase letters

// [a-z] → Lowercase letters

// [^A-Za-z0-9] → Any character except letters and digits (i.e., special characters)

// Let me know if you want to highlight the characters in the string or build a UI around it!