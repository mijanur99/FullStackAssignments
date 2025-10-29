// let myNumber = 10;
// console.log(myNumber);
// console.log("Hello, World!");

// let a=42;
// console.log(a);

//  let b=7;
// //  console.log(b);
// console.log(typeof(b));


/*
function setValue() {
    x = 5; // No let/var/const: x becomes a global variable!
}
setValue();
console.log(x); // Outputs: 5 (x is accessible globally, which is unsafe)

*/




// let a= "Mijanur"
// let b="Sardar"
// console.log(a+" "+b)


// const readline = require('readline').createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// readline.question('Enter a number: ', (input) => {
//   let num = Number(input);
//   let square = num * num;
//   console.log(`The square of ${num} is ${square}`);
//   readline.close();
// });

// const readline = require('readline').createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// readline.question('Enter first number: ', (input1) => {
//   readline.question('Enter second number: ', (input2) => {
//     let a = Number(input1);
//     let b = Number(input2);
//     let sum = a + b;
//     console.log(`The sum of ${a} and ${b} is ${sum}`);
//     readline.close();
//   });
// });



// let arr=['mijanur sardar','avijit rajput', 'akash rajpal'];
// console.log(arr);
// console.log(arr[0]);



//replaces all occurrences of 'i' with 's' in the first element of the array.

// let arr = ['mijanur sardar', 'avijit rajput', 'akash rajpal'];
// arr[0] = arr[0].replace(/i/g, 's');
// console.log(arr);
// note here /g means global occarence of perticular charectar 


// str='apple';
// console.log(str[2]='s');
// console.log(str);
//not possible



// print all even number from 2 to 10

// for(let i=2;i<=10;i+=2){
//     console.log(i);
// }

// for(let i=10;i>= 2;i-=2){
//     console.log(i);
// }




// print maltiplication table of 5

//logic1
// const j=5;
// for(let i=1;i<=10;i++){
//     result=j*i;
//     console.log(result);
// }

//logic2
// for(let i=5;i<=50;i+=5){
//     console.log(i);
// }


//traverse an array and print all elements
let busket=['apple', 'banana', 'lichi','nut'];
// for(let i=0; i<busket.length; i++)
// {
//     console.log(busket[i]);
// }

//traverse an array and print all elements in reverse order
for(let i=busket.length-1; i>=0; i--)
{
    console.log(busket[i]);
}
