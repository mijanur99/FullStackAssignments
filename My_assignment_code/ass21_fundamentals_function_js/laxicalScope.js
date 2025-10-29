
// Q1. Write a JavaScript function called outerFunction that takes a parameter and returns an inner function.
// The inner function should access both the parameter of outerFunction and a variable declared within
// outerFunction. Demonstrate how lexical scoping allows the inner function to maintain access to these
// variables even after outerFunction has finished executing.


function outerFunction(param) {
    let outerVar = "I'm from outerFunction!";
    return function innerFunction() {
        console.log(`Parameter: ${param}`);
        console.log(`Outer variable: ${outerVar}`);
    };
}

// Create the inner function by calling outerFunction
const myFunc = outerFunction("Hello");

// Even though outerFunction has finished, innerFunction still has access to param and outerVar
myFunc();
// Output:
// Parameter: Hello
// Outer variable: I'm from outerFunction!




// Explanation:

// innerFunction can access both param and outerVar because of lexical scoping and closures in JavaScript.
// Even after outerFunction finishes, the returned innerFunction "remembers" the environment where it was created.


function outerFunction(outerParam) {
  let outerVariable = "I'm from outerFunction";

  // Inner function
  function innerFunction() {
    console.log("Outer Parameter:", outerParam);
    console.log("Outer Variable:", outerVariable);
  }

  return innerFunction; // returning the inner function
}

// Create a closure
const myClosure = outerFunction("Hello");

// Even though outerFunction has finished executing,
// innerFunction still has access to outerParam and outerVariable
myClosure();


//out put:
// Outer Parameter: Hello
// Outer Variable: I'm from outerFunction

// 🔍 Explanation:
// Lexical scoping means a function remembers the scope in which it was declared.

// innerFunction was defined inside outerFunction, so it has access to:

// outerParam (the parameter of outerFunction)

// outerVariable (a local variable inside outerFunction)

// Even after outerFunction is done, myClosure() still remembers those variables, thanks to a closure.
