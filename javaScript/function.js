//Functions
//What is functon in JavaScript ?

//It is a block code that can be executed together by wrapping them in a module

// {


// }
// A function is an independent block of code that can perform specific task and can be reused in the program. 
// It can take input parameters and return a value.
// It does not belongs to any object 


//Example

function add(a, b) {

    return a + b;
}

console.log(add(5, 10));

console.log(add(20, 30));


function substract(a, b) {

    return a - b;
}

console.log(substract(10, 5));

console.log(substract(20, 10));


//function which does not have any name is called as anonymous function

let multiplyInt = function (c, d) { 
    return c * d;
};

console.log(multiplyInt(5, 10));
console.log(multiplyInt(20, 30));

//Alternate way to write anonymous function is by using arrow function

let multiply = (e, f) => {
    return e * f;
};

console.log(multiply(5, 10));
console.log(multiply(20, 30));


//Methods in JavaScript
//What is difference between function and method in JavaScript?

//Method is simply a function that is stored as a prperty of an object 
//Method : a function that belongs to an object or class

class Login{

validLogin(a, b){


return a + b;

}

}


const testLogin = new Login();

console.log(testLogin.validLogin(5, 10));