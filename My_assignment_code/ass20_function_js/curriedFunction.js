// ❓❓❓Write a JavaScript function called curry that takes a function as an argument and returns a curried version of that function.
//  The curried function should accept arguments one at a time and return a new function until all arguments are provided. 
//  Then, it should execute the original function with all arguments.Test the curry function with a function that adds two numbers.



function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        } else {
            return function(...nextArgs) {
                return curried(...args, ...nextArgs);
            };
        }
    };
}

// Example function to add two numbers
function add(a, b) {
    return a + b;
}

const curriedAdd = curry(add);

console.log(curriedAdd(2)(3)); // Output: 5
//console.log(curriedAdd(4, 5)); // Output: 9






// 💡💡💡Explanation:

// curry takes a function and returns a curried version.
// The curried function collects arguments one at a time (or more) until all are provided, then calls the original function.
// Tested with an add function.

