/* Operators in JavaScript

Operator is a symbol or keyword that can perform any operations or 
task which provide us output value.

Tyepes of Operators in JavaScript--

1. Arithetic Operator - used to perform arithmetic operations on numbers/mathematical operations

examples- +, -, *, /, %, ++, --

2. Assignement Operator - Used to assign values to variables

example- =, +=, -=, *=, /=, %=

3.Comparison Operator- Used to compare two values and return a boolean value (true, false)

example- ==, ===, !=, !==, >,<,>=,<=

4. Logical Operator - Used to combine multiple boolean expression and returns a boolen value

example- &&, ||, !

5. String Operators- Used to concatenate strings

example : +, +=

let str1 = 'Hello'
le str2 = 'World'

let results = str1+ ' '+str2   //Hello World


*/

//Arithemetic Operator

let a = 10;
let b = 5;

let adddition = a + b;

console.log(adddition)

let substraction=  a - b;
console.log(substraction);

let multiplication = a*b;
console.log(multiplication);

let division = a / b;
console.log(division);

let modulus= a%b;
console.log(modulus);

//Assigment operator

let x = 50;
console.log(x);

x = x+5; //output 55
x+=5;

console.log(x);

x-=10
console.log(x);

x*=2;
console.log(x);

x/=3;
console.log(x);

//Comparison Operator

let c =10;  //number
let d ='10' //string

let isEqual = c==d;  //output - true
console.log(isEqual);

let isStrictEqual = c===d; //output -false
console.log(isStrictEqual);

//What is difference between =, ==, ===

let isGreaterthan = c>d;  //ouput false
console.log(isGreaterthan);

let isLessthan = c<d;  //ouput false
console.log(isGreaterthan);

let e = 20;
let f = 20;

let isGreaterthanEqual = e>=f;  //output -true
console.log(isGreaterthanEqual);


let isLessthanEqual = e<=f;  //output -true
console.log(isGreaterthanEqual);

let isNotEqual = e!=f;  //output -false
console.log(isNotEqual);


/*Logical Operator
//It is used for combining multiple conditions together

//  && - AND Operator 
// || -  OR Operator
// ! - NOT operator

&& And

T * T = T
T * F = F
F * T = F
F * F = F

|| OR

T + T = T
T + F = T
F + T = T
F + F = F

*/

a = 10;
b = 20;

let andOperator = (a>5) && (b>15);  // output  -true
console.log(andOperator)

let andOperator2 =  (a>15) && (b>15);  // output  -false
console.log(andOperator2)

let orOperator =  (a>15) || (b>10);  // output  -true
console.log(andOperator)

let orOperator2 =  (a>15) || (b>30);  // output  -false
console.log(orOperator2)

let notOperator = !(a>15 || b>30);  // output  - true 
console.log(notOperator)


//string operators


let str1 = 'Hello'
let str2 = 'World'

let results = str1+ ' '+str2   //Hello World
console.log(results);

let firstName = 'John'
let lastName = 'Doe'

let userName = firstName+ ' '+lastName;

console.log(userName);