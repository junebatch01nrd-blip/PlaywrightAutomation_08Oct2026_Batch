//oops concept 
// Inheritance is a mechanism in object-oriented programming that allows one class (called a subclass or derived class) to inherit properties and behaviors (methods) from another class (called a superclass or base class). This promotes code reusability and establishes a hierarchical relationship between classes.
// polymorphism is the ability of different classes to be treated as instances of the same class through a common interface. It allows methods to do different things based on the object it is acting upon, even if they share the same name. This enables flexibility and extensibility in code design.
// Encapsulation is the bundling of data (attributes) and methods (functions) that operate on that data into a single unit, typically a class. It restricts direct access to some of an object's components, which can prevent the accidental modification of data and promote modularity and maintainability in code design.
// Abstraction is the concept of hiding the complex implementation details of a system and exposing only the essential features or functionalities to the user. It allows developers to focus on what an object does rather than how it does it, promoting simplicity and reducing complexity in code design.

//What is Inheritence 
// Inheritence is the process of aquiring all methods , variables, and properties from parent class.
// It Can aceess with keyword "extends" in javascript.
// Need to import the parent class to provide information to child class while creating the object of child class.

import {Person} from "./basicClass.js";

class Pet extends Person {
    constructor(firstName, lastName, age) {
        super(firstName, lastName, age);
       
    }

  

    getAddress(address) {
        return address;
    }

       getAddress() {
        return "Shivaji Nagar, Mumbai";
    }

    getLocation() {
    return "Mumbai"
}

}

//Polymorphism-
//- Method Overriding - when child class provides 
// specific implementation a method that is already defined in its parent class
//-Method Overloading - when a class has multiple methods with the same name but different parameters (number or type) within the same class. 
// JavaScript does not support method overloading in the traditional sense, but you can achieve similar behavior using default parameters or by checking the number and types of arguments passed to a function.

let pet = new Pet("Dog", "Pug", 5);

console.log(pet.fullname());
console.log(pet.getLocation());
console.log(pet.age);
console.log(pet.getAddress());
console.log(pet.getAddress("Khadkwasla Pune"));


//Encapsulation
//-Encapsulation is the process of wrapping data (variables) and methods (functions) into a single unit called class. 
//-It restricts direct access to some of an object's components, which can prevent the accidental modification of data and promote modularity and maintainability in code design.
//-Encapsulation is achieved using access modifiers like public, private, and protected. 
//-In JavaScript, we can use the # symbol to declare private fields and methods within a class.


//Abstraction
//-Abstraction means hiding the internal implementation details and exposing only the necessary functionalities to the user.
