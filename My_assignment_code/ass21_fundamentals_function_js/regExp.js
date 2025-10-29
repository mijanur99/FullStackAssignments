// Q2. Create a JavaScript program that demonstrates the basic usage of regular expressions. 
// Write a function that takes a regex pattern and a string as input and returns true if there is a match, and false otherwise. 
// Test  the function with various patterns and strings.

// Function to test a regex pattern against a string
function testRegex(pattern, inputString) {
  const regex = new RegExp(pattern); // Create a RegExp object
  return regex.test(inputString);    // Returns true if match found
}

// Testing the function with different patterns and strings
console.log(testRegex("hello", "hello world"));      // true
console.log(testRegex("^hi", "hi there"));           // true (starts with "hi")
console.log(testRegex("world$", "hello world"));     // true (ends with "world")
console.log(testRegex("\\d+", "The year is 2025"));  // true (contains digits)
console.log(testRegex("bye", "hello world"));        // false (no match)
console.log(testRegex("a.b", "acb"));                // true (dot matches any character)
console.log(testRegex("cat|dog", "I have a dog"));   // true (matches "dog" or "cat")

 

// 🔍 Explanation:
// RegExp(pattern) creates a regular expression object from the pattern string.

// test(inputString) checks if the pattern exists in the string.

// \\d+ means "one or more digits".

// ^ matches the start of the string.

// $ matches the end of the string.

// | acts like OR (cat or dog).

// . matches any single character.


// Output:
// true
// true
// true
// true
// false
// true
// true
