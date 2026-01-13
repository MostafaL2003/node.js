

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greeting(){
        console.log(`Hello ${this.name} You are ${this.age} Years old !`); 
    }
}

module.exports = Person;