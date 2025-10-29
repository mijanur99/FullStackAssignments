// 4. Assignment: Building a Student Management System
// Description:
// You are tasked with building a student management system using JavaScript. The system should allow you to
// perform various operations on a list of students, including adding, updating, deleting, and displaying student
// information.
// Requirements:
// Here is an initial array of students. Each student is represented as an object with the following properties: id,
// firstName, lastName, age, and grade.
// const students = [
//     { id: 1, firstName: "John", lastName: "Doe", age: 20, grade: "A" },
//     { id: 2, firstName: "Jane", lastName: "Smith", age: 22, grade: "B" },
//     { id: 3, firstName: "Jim", lastName: "Brown", age: 19, grade: "C" },
//    //add more students as needed
// ];

// Implement the following functions using pure JavaScript (without any external libraries or frameworks):
// a. Add a Student: Create a function to add a new student to the array.
// b. Update Student Information: Create a function to update a student's information based on their id.
// c. Delete a Student: Create a function to delete a student based on their id.
// d. List All Students: Create a function to display a list of all students.
// e. Find Students by Grade: Create a function to find all students who have a specific grade.
// f. Calculate Average Age: Create a function to calculate the average age of all students using array method.



// Initial list of students
const students = [
    { id: 1, firstName: "John", lastName: "Doe", age: 20, grade: "A" },
    { id: 2, firstName: "Jane", lastName: "Smith", age: 22, grade: "B" },
    { id: 3, firstName: "Jim", lastName: "Brown", age: 19, grade: "C" },
];

// a. Add a Student
function addStudent(id, firstName, lastName, age, grade) {
    const newStudent = { id, firstName, lastName, age, grade };
    students.push(newStudent);
    console.log(`Student added: ${firstName} ${lastName}`);
}

// b. Update Student Information by ID
function updateStudent(id, updatedInfo) {
    const index = students.findIndex(student => student.id === id);
    if (index !== -1) {
        students[index] = { ...students[index], ...updatedInfo };
        console.log(`Student with ID ${id} updated.`);
    } else {
        console.log(`Student with ID ${id} not found.`);
    }
}

// c. Delete a Student by ID
function deleteStudent(id) {
    const index = students.findIndex(student => student.id === id);
    if (index !== -1) {
        const removed = students.splice(index, 1);
        console.log(`Student removed: ${removed[0].firstName} ${removed[0].lastName}`);
    } else {
        console.log(`Student with ID ${id} not found.`);
    }
}

// d. List All Students
function listAllStudents() {
    console.log("List of All Students:");
    students.forEach(student => {
        console.log(`ID: ${student.id}, Name: ${student.firstName} ${student.lastName}, Age: ${student.age}, Grade: ${student.grade}`);
    });
}

// e. Find Students by Grade
function findStudentsByGrade(grade) {
    const filtered = students.filter(student => student.grade === grade);
    console.log(`Students with Grade ${grade}:`);
    filtered.forEach(student => {
        console.log(`${student.firstName} ${student.lastName} (ID: ${student.id})`);
    });
}

// f. Calculate Average Age
function calculateAverageAge() {
    const totalAge = students.reduce((sum, student) => sum + student.age, 0);
    const avgAge = (students.length > 0) ? (totalAge / students.length).toFixed(2) : 0;
    console.log(`Average Age of Students: ${avgAge}`);
}


// Example Usage
addStudent(4, "Alice", "Walker", 21, "A");
updateStudent(2, { age: 23, grade: "A" });
deleteStudent(3);
listAllStudents();
findStudentsByGrade("A");
calculateAverageAge();




// console.log(students);



// Summary of What Each Function Does:
// addStudent(): Adds a new student object to the array.

// updateStudent(): Updates student data by merging new values with existing ones.

// deleteStudent(): Removes a student from the array using their ID.

// listAllStudents(): Prints details of all students.

// findStudentsByGrade(): Filters and lists students with a specific grade.

// calculateAverageAge(): Uses .reduce() to calculate the mean of student ages.