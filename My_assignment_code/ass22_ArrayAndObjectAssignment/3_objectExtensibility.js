// 3. Object Extensibility and Sealing
// a) Use the Object.preventExtensions method to prevent any further additions of properties to the student object.
// b) Use the Object.isExtensible method to check if the student object is extensible. Store the result in a variable
// called extensibleStatus.
// c) Create a new object called teacher with a 'subject' property set to 'Math'.
// d) Use the Object.seal method to seal the teacher object, preventing any additions or deletions of properties.
// e) Use the Object.isSealed method to check if the teacher object is sealed. Store the result in a variable called
// sealedStatus.
// f) Print the extensibleStatus and sealedStatus to the console.



// a) Create a student object and prevent extensions
const student = { name: "Mijanur", age: 22 };
Object.preventExtensions(student);

// b) Check if the student object is extensible
const extensibleStatus = Object.isExtensible(student);

// c) Create a teacher object with a 'subject' property
const teacher = { subject: "Math" };

// d) Seal the teacher object
Object.seal(teacher);

// e) Check if the teacher object is sealed
const sealedStatus = Object.isSealed(teacher);

// f) Print the statuses
console.log("Is student extensible?", extensibleStatus); // false
console.log("Is teacher sealed?", sealedStatus);         // true


// Object.preventExtensions() locks the object from growing, but does not make it fully immutable.

//Object.seal() locks the object's structure (no add/remove), but lets you modify existing property values.