// 5. You are given a JavaScript object representing a student's information. Your task is to use the 'for...in' loop to iterate over the properties of the object and perform various operations.
// // Example object
// const student = {
//   name: "Alice",
//   age: 22,
//   major: "Computer Science",
//   GPA: 3.8,
//   isEnrolled: true
// };

// a. Create a function displayStudentInfo that takes the student object as a parameter. Inside this function, use a 'for...in' loop to iterate over the properties of the student object and print each property and its corresponding value to the console. The output should look something like this:

// property: name, value: Alice
// property: age, value: 22
// property: major, value: Computer Science
// property: GPA, value: 3.8
// property: isEnrolled, value: true


// Example object
const student = {
  name: "Alice",
  age: 22,
  major: "Computer Science",
  GPA: 3.8,
  isEnrolled: true
};

// Function to display student info using for...in loop
function displayStudentInfo(studentObj) {
  for (let property in studentObj) {
    console.log(`property: ${property}, value: ${studentObj[property]}`);
  }
}

// Call the function
displayStudentInfo(student);



// 🧠 What Happens Internally:
// The loop runs once for each property of the student object.

// Here's the internal process step-by-step:

// First iteration:

// property = "name"

// student[property] = student["name"] = "Alice"

// Output: property: name, value: Alice




// Second iteration:

// property = "age"

// student[property] = student["age"] = 22

// Output: property: age, value: 22




// Third iteration:

// property = "major"

// student["major"] = "Computer Science"

// Output: property: major, value: Computer Science




// Fourth iteration:

// property = "GPA"

// student["GPA"] = 3.8

// Output: property: GPA, value: 3.8





// Fifth iteration:

// property = "isEnrolled"

// student["isEnrolled"] = true

// Output: property: isEnrolled, value: true

// 📝 Notes:
// The loop automatically stops when all properties have been iterated.

// It only iterates over the object's own enumerable properties (not ones inherited from a prototype, unless explicitly set).
