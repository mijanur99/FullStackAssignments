
//❓❓❓ Write a JavaScript function called factorial that calculates the factorial of a non-negative integer using recursion. 
// Test the function with different inputs.



function factorial(n) {
    if (n === 0 || n === 1) { // Base case: stop recursion
        return 1;
    } else {
        return n * factorial(n - 1);// Recursive call
    }
}

// Test the function with different inputs
console.log(factorial(0));  // Output: 1
console.log(factorial(1));  // Output: 1
console.log(factorial(5));  // Output: 120
console.log(factorial(7));  // Output: 5040



//💡💡explain how recurtion is working

// Recursion is a programming technique where a function calls itself to solve a problem.

// Recursion is when a function calls itself to solve a smaller part of the problem until it reaches a stopping condition (base case).
// Here’s how recursion works in the factorial function:

// function factorial(n) {
//     if (n === 0 || n === 1) {   // Base case: stop recursion
//         return 1;
//     } else {
//         return n * factorial(n - 1); // Recursive call
//     }
// }

// Step-by-step for factorial(5):

// factorial(5)
// → 5 * factorial(4)
// factorial(4)
// → 4 * factorial(3)
// factorial(3)
// → 3 * factorial(2)
// factorial(2)
// → 2 * factorial(1)
// factorial(1)
// → 1 (base case reached)
// Now, the calls resolve in reverse:

// factorial(2) returns 2 * 1 = 2
// factorial(3) returns 3 * 2 = 6
// factorial(4) returns 4 * 6 = 24
// factorial(5) returns 5 * 24 = 120
// Summary:
// Recursion breaks the problem into smaller subproblems, 
// solves them, and combines the results. The base case prevents infinite recursion.