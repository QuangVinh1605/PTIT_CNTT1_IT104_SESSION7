abstract class Animal{
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    abstract makeNoise(): void;
    printName(): void {
        console.log(`ten: ${this.name}`);
    }
}
class Cat extends Animal{
    makeNoise(): void{
        console.log(`meo meo`);
        
    }
}

class Dog extends Animal{
    makeNoise(): void {
        console.log(`go go`);
        
    }
}

const cat = new Cat("con cho");
const dog = new Dog("con meo");

cat.printName();
dog.printName();

cat.makeNoise();
dog.makeNoise();

