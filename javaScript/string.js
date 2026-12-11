//String - primitive data
//Represents sequnce of character enclosed in single quote or double quote


let day = 'tuesday'   //TUESDAY

let CapitalLetter = "INDIA"

console.log(day)

//how to modify string as Uppercase and lowercase

console.log(day.toUpperCase());  // TUESDAY
console.log(CapitalLetter.toLowerCase()); //india

//how to check string length

console.log(day.length); //

//how to slice the string value 

console.log(day.slice(0,4))  // tues


//how to split string 

let splitDay = day.split('s')  // ['tue', ' day' ] 'firstname lastname'

let fullName = 'firstname lastname'

let splitfullName = fullName.split(' ')

console.log(splitDay);
console.log(splitfullName);

console.log(splitDay[0]);   //tue
console.log(splitDay[1]);   //day

console.log(splitDay[0].length);

//how to remove white space from string

console.log(splitDay[1].trim().length);

let fname = " Firstname";

console.log(fname.length);
console.log(fname.trim().length);

//how to convert number into string

let date = '10'

let nextDate = '25'

let add = nextDate + date

console.log(add)  // 
console.log(typeof(add));

newAdd = parseInt(nextDate) + parseInt(date) 

console.log(newAdd);

console.log(typeof(newAdd));

//how to convert number into string


let newAddConvertToString = newAdd.toString();    //parseInt, toString

console.log(newAddConvertToString)

console.log(typeof(newAddConvertToString));


let bigDay = 10;  
console.log(typeof(bigDay));

let bigDayString = bigDay.toString();
console.log(typeof(bigDayString));

//how to concatenate 2 string values together

let word = 'Hello'
let newWord = word + bigDayString

console.log(newWord);


//how to count each character from string array

let strigArray = ['apple', 'banana', 'mango']

console.log(strigArray);

console.log(strigArray.length);

let stringarraychar = strigArray.join();  //'apple banana mango'

console.log(stringarraychar);

console.log(stringarraychar.length);






