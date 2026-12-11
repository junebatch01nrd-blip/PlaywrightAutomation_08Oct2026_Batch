//Classes
//constructor is a special method for creating and initializing an object created with a class. 
//There can only be one special method with the name "constructor" in a class. 
// A SyntaxError will be thrown if the class contains more than one occurrence of a constructor method.


export class Person {
   

    constructor(firstName, lastName, age) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }

    
        fullname() {
                return `${this.firstName} ${this.lastName}`

        }

getLocation() {
    return "Pune"
}


}


// let person = new Person("Shailedra", "Pande", 25);

// console.log(person.fullname());
// console.log(person.getLocation());
// console.log(person.age);

// let person1 = new Person("Ramesh", "Wagh", 35);
// console.log(person1.fullname());
// console.log(person1.getLocation());
// console.log(person1.age);
