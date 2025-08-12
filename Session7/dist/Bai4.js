"use strict";
class Person {
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfor() {
        console.log(`student id: ${this.id},studen name:${this.name}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfor() {
        console.log(`teacher name:${this.name},subject:${this.subject}`);
    }
}
const student = new Student("Nguyen Quang Vinh", "b24");
student.displayInfor();
const teacher = new Teacher("Ngo Van Quy", "react js");
teacher.displayInfor();
