/*
Array in JavaScript

What is an array ?

- array is collection multiple values stored in single variable
- If we have set of elements then we can store those elements in one container which is called as 
 array

  let fruit = "apple";
                        ---Declaration ..singlr value

 const fruits = ['apple', 'banana','mango', 'grapes']
 //array declaration for list of elements from same group

 let cities = ['Pune', 'Bangalore', 'Mumbai']


 let numbers = [1, 2, 3,4,5,6,7,9,10]

 let marks =[ 80, 90, 56, 75, 85, 65]



*/


var marks = [90, 80,70,60,50]

var marks = [90, 80,70, 55, 57, 40]

console.log(marks);

//how to update index value in array

marks[0] = 100;

console.log(marks);

//access by index value and print the value 

console.log(marks[0]);
console.log(marks[1]);
console.log(marks[2]);
console.log(marks[3]);
console.log(marks[4]);

//how to check length of an array

console.log(marks.length)

//how to access index number from value in array

console.log(marks.indexOf(40));


//subarray

pcm = marks.slice(2,5)
console.log(pcm);

//how to add element in array

console.log(marks);
marks.push(45);
console.log(marks);

//how to add elelemnt in first index 
marks.unshift(37);
console.log(marks);


//how to delete element from array
marks.pop()
console.log(marks);

//how to remove first index value 

marks.shift();
console.log(marks);

//javascript array is always dynamic even if we declare the size 
//still we can add elements above its define size 

var students = new Array(4)

students[0] = 'Ramesh';
students[1] = 'Ganesh';
students[5] = 'Shyam'

console.log(students);


//reduce/filter/map

//var marks = [90, 80,70, 55, 57, 40]

//reduce- reduce is used to combine all elements of an array in one value

let sum = 0;

for (let i = 0; i < marks.length; i++) {
    sum = sum + marks[i];
}

console.log(sum);

let total = marks.reduce((sum, mark) => sum + mark, 0);

console.log(total);

//filter - filter is used to filter the elements of an array based on some condition

//var marks = [90, 80,70, 55, 57, 40]

//flter evenscore from marks array

let evenScore = [];
for (let i = 0; i < marks.length; i++) {
    if (marks[i] % 2 == 0) {
        evenScore.push(marks[i]);
    }
}
console.log(evenScore);

//Filter method is used to filter the elements of an array based on some condition
let filterEvenScore = marks.filter((mark) => mark % 2 == 0);
console.log(filterEvenScore);


//Map - map is used to create a new array by applying a function to each element of an array
//Map is used to transform existing array element with new values without chnaging its array size


let price = [2000, 1200, 5000, 3000];

gstPrice = price.map(price=> price*1.8);
console.log(gstPrice);

//reduce/filter/map

