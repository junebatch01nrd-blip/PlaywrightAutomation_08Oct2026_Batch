/*

---------------Data types in JavaScript--------------------------------

What is Data types

kind of value which variable is storing is called as data types.


there are 2 types of data types in javascript

1. Primitive data types -- immutable data types, and fixed in size and holds the single value

2. Non Primitive data types -- mutable data types, it can holds the multiple value 


let name = 'John Shown';  //String memory allocation 1001

let age = 30, // number memory alocation 1002

name = 'smith' // String memory allocation -1003


There  arev 7 primitive Data types 

1. String - Represents sequence of character enclosed in single quote or double quote

let country = "USA"
    country = 'India'

2. Number - Represents numeric value, it can be integer or floating point

let age = 30
let price = 99.99


3. Boolean- Represents logical values, can be either true or false

let isMarried = true;
let isStudent = false;

4. Null - Represents the intentional absence of any object value

let result = null;
let searchbox = null;

5. Undefined - Represents a variable that has been declared but has not been assigned a value

let name;
console.log(name)  /// output - undefined

name = "John"
console.log(name)   /// output - John

6. BigInt - Represents whole number larger than 2^53 -1 

let bigNumber = 12323434325224534552452524545425252524525245245245245252524524524524525n;

7. Symbol- Represents a unique and immutable value , often used as object property keys

let uniqueId = Symbol('id')


Non-Primitive Data types 
object, arrays, and functions
They can hold multiple values and they are mutable

1. Object - Object is a collection of proprties 
            Properties is the combination of key and value pairs

let employee ={

name: 'John',
age: 35,
isMarried:true,
empID: 12345,
Department: 'IT'

}

console.log(employee.name) ///output --John
console.log(employee.age)  //output -- 35
console.log(employee)  ///


2.Array -- Represents an ordered list of values

let fruits = ['apple', 'banana, 'orange']
let country = ['India', 'China', 'USA']

console.log(fruits[0])
console.log(fruits[1])
console.log(fruits[2])

console.log(fruits);

3.Fuction- Represents a reusable block of code that can be called with arguments and returns a value

function greet(name){

return Hello, $(name)!;

}

console.log(greet('Bhushan'));  // output -- Hello Bhushan!
console.log(greet('Manthan'));  //


*/

let name = "Hello World";  // String
console.log(typeof name);

let age = 25;  //Number
console.log(typeof age);

let isStudent = true;  //Boolean
console.log(typeof isStudent);

let searchTextbox = null; //
console.log(typeof searchTextbox);
console.log(searchTextbox);


let results;
console.log(typeof results);
console.log(results);

let bignumber = 1234445454545454545454544454545454545454545454554545454554545455454545545545454545n;

console.log(typeof bignumber);
console.log(bignumber);

let x = Symbol('id'); //Symbol
console.log(typeof x);
console.log(x);

const userName = 'price@xdss.com'
const password = 1234556

console.log(typeof password);
console.log(password);
console.log(userName);