
//❓❓❓❓ Create an arrow function called square that takes a number as an argument and returns its square. 
// Use the arrow function to calculate the square of a given number and display the result.


// const calculateSquare = (num) => { return num * num; }; // when  we  want to execute arrow function with single line statement 
                                                           // then it is optional to use curly braces and return statement
const calculateSquare = num => num * num;//  for single parameter we can use arrow function without parentheses , 
                                        // it is optional to use parentheses 
                                        // but if you have more than one parameter or having no parameter
                                        // then you must need to use parentheses
let number=5;
console.log('Square of ' + number + ' is: ' + calculateSquare(number)); // calling arrow function with single parameter
//Here calculateSquare is not a  function name , it is a function variable that holds a function but we can call it like a function.




// 🙋‍♂️🙋‍♂️🙋‍♂️🙋‍♂️another example of arrow function.......

// // you can also use arrow function with multiple parameters
// const calculateSum = (a, b) => a + b;
// console.log('Sum of ' + number + ' and 10 is: ' + calculateSum(number, 10)); // calling arrow function with multiple parameters


// // you can also use arrow function with no parameters
// const greet = () => 'Hello, World!';
// console.log(greet()); // calling arrow function with no parameters



// // 💡💡💡Arrow functions are a more concise syntax for writing function expressions in JavaScript.