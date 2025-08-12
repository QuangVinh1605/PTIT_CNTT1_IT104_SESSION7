"use strict";
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`ten: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log(`meo meo`);
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log(`go go`);
    }
}
const cat = new Cat("con cho");
const dog = new Dog("con meo");
cat.printName();
dog.printName();
cat.makeNoise();
dog.makeNoise();
