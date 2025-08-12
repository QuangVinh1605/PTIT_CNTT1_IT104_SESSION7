abstract class Person{
    public name: string;

    constructor(name: string) {
        this.name = name;
    }
    public displayInfor(): void;
        
}

class Student extends Person{
    public id: string;

    constructor(name: string, id: string) {
        super(name);
        this.id = id;
    }
    displayInfor(): void {
        console.log(`student id: ${this.id},studen name:${this.name}`);

        
    }

}
class Teacher extends Person{
    public subject: string;
    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }
    displayInfor(): void {
        console.log(`teacher name:${this.name},subject:${this.subject}`);


    }
}
const student = new Student("Nguyen Quang Vinh","b24");
student.displayInfor();

const teacher = new Teacher("Ngo Van Quy", "react js");
teacher.displayInfor();
