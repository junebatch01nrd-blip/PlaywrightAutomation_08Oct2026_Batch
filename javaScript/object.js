//Object- is a non primitive data type that allows you to store collections of data in key-value pairs. 
//It is a fundamental part of JavaScript and is used to represent real-world entities and their properties.
//Object is a collection properties 
//properties are the key and value pair

//Object can store multiple data types like String, number, boolean, null, undefined, and function

//How can we define object in JavaScript?

let fruit = 'Apple'; //single value

const fruits = ['Apple', 'Banana', 'Mango', 'Grapes']; //array declaration for list of elements from same group

//Object declaration
let students = [{

    studentId:101,
    firstName: 'Shailesh',
    lastName: 'Pande',
    email: 'spande@mailinator.com', 
    age: 30,
    isStudent: true,
    grade: 'A'
},
{
    studentId:102,
    firstName: 'Ramesh',
    lastName: 'Sharma',
    email: 'rsharma@mailinator.com',
    age: 22,
    isStudent: false,
    grade: 'B'
}

];

//How to access object properties in javascript?
// dot notation // objectname.propertyname --key

console.log(students[0].firstName); // Output: Shailesh

console.log(students[0].age); // Output: 30

//Second way to access object properties in javascript
// bracket notation // objectname['propertyname'] --key

console.log(students[1]['email']); // Output: spande@mailinator.com
console.log(students[1]['isStudent']); // Output: true


//how to update object properties in javascript?
students.firstName = 'Ramesh';
console.log(students);


//how to check properties present or not in object?

console.log('age' in students); // Output: true
console.log('gender' in students); // Output: false


//how to interrate object properties in javascript?

for (let x in students) {
    console.log(students[x]);

};

console.log(students[1].lastName); // Output: Sharma

let student = students.find(s=> s.studentId === 102);

console.log(student.email); // Output: rsharma@mailinator.com