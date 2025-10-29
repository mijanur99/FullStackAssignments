

//❓🤔❓❓❓ This code checks the marks and prints the grade based on the given conditions.

let marks=91;
if (marks >90) {
    console.log("Grade A");
}
else if(marks> 70 && marks <= 90) {
    console.log("Grade B");
}
else if(marks >= 50 && marks <= 70) {
    console.log("Grade C");
}
else
{
    console.log("Grade F");
}




// 🙋‍♂️🙋‍♂️🙋‍♂️If you want to take input from the user in a Node.js environment,
// you can use the built-in `readline` module or a package like `prompt-sync`.
// Using Node.js built-in readline module for asynchronous input



// const readline = require('readline').createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// readline.question('Enter your marks: ', (input) => {
//   let marks = Number(input);
//   if (marks > 90) {
//     console.log("Grade A");
//   } else if (marks > 70 && marks <= 90) {
//     console.log("Grade B");
//   } else if (marks >= 50 && marks <= 70) {
//     console.log("Grade C");
//   } else {
//     console.log("Grade F");
//   }
//   readline.close();
// });











//🙋‍♂️🙋‍♂️🙋‍♂️ Using prompt-sync for synchronous input in Node.js
// If you want an easy way to take input for marks (without using readline),
//  you can use the prompt-sync package, 
//  which lets you write code similar to how you would in a browser.
// First, install prompt-sync using npm:
// npm install prompt-sync

// const prompt = require('prompt-sync')();

// let marks = Number(prompt('Enter your marks: '));

// if (marks > 90) {
//   console.log("Grade A");
// } else if (marks > 70 && marks <= 90) {
//   console.log("Grade B");
// } else if (marks >= 50 && marks <= 70) {
//   console.log("Grade C");
// } else {
//   console.log("Grade F");
// }